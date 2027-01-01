// PIV SSH issuer. Deploy separately from the desktop, with a dedicated OpenBao role.
package main

import (
	"bytes"
	"context"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rsa"
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"encoding/pem"
	"errors"
	"io"
	"log"
	"maps"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"
	"time"

	"golang.org/x/crypto/ssh"
)

type config struct {
	Listen, ServerCertificate, ServerKey, ClientCA, PIVRoots, PIVIntermediates string
	SignURL, BaoCA, TokenFile, SSHCA                                           string
	Kanidm                                                                     directoryConfig
}
type evidence struct{ Statement, Device []byte }
type issuer struct {
	roots, intermediates *x509.CertPool

	resolve func(context.Context, string) (string, error)
	ca      ssh.PublicKey
	sign    func(context.Context, string, ssh.PublicKey, bool) (string, error)
}

var denied = errors.New("enrollment rejected")
var login = regexp.MustCompile("^[a-z_][a-z0-9_-]{0,62}$")

func (i issuer) authorize(client *x509.Certificate, proof evidence) (string, ssh.PublicKey, error) {
	if len(client.EmailAddresses) != 1 || client.IsCA || !clientAuth(client) {
		return "", nil, denied
	}
	device, err := x509.ParseCertificate(proof.Device)
	if err != nil {
		return "", nil, denied
	}
	if _, err = device.Verify(x509.VerifyOptions{Roots: i.roots, Intermediates: i.intermediates, KeyUsages: []x509.ExtKeyUsage{x509.ExtKeyUsageAny}}); err != nil {
		return "", nil, denied
	}
	statement, err := x509.ParseCertificate(proof.Statement)
	if err != nil || !bytes.Equal(statement.RawIssuer, device.RawSubject) ||
		(!strings.EqualFold(statement.Subject.CommonName, "YubiKey PIV Attestation 9a") &&
			!strings.EqualFold(statement.Subject.CommonName, "YubiKey PIV Attestation 9d")) ||
		!bytes.Equal(client.RawSubjectPublicKeyInfo, statement.RawSubjectPublicKeyInfo) {
		return "", nil, denied
	}
	// Some factory F9 certificates lack CA basic constraints. Verify the
	// statement signature directly after validating the factory chain.
	if device.CheckSignature(statement.SignatureAlgorithm, statement.RawTBSCertificate, statement.Signature) != nil {
		return "", nil, denied
	}
	var policy []byte
	for _, ext := range statement.Extensions {
		if ext.Id.String() == "1.3.6.1.4.1.41482.3.8" {
			policy = ext.Value
		}
	}
	if len(policy) != 2 || policy[0] != 2 || policy[1] < 1 || policy[1] > 3 {
		return "", nil, denied
	}
	switch pub := client.PublicKey.(type) {
	case *ecdsa.PublicKey:
		if pub.Curve != elliptic.P256() {
			return "", nil, denied
		}
	case *rsa.PublicKey:
		if pub.N.BitLen() != 2048 || pub.E != 65537 {
			return "", nil, denied
		}
	default:
		return "", nil, denied
	}
	key, err := ssh.NewPublicKey(client.PublicKey)
	return client.EmailAddresses[0], key, err
}

func clientAuth(cert *x509.Certificate) bool {
	for _, usage := range cert.ExtKeyUsage {
		if usage == x509.ExtKeyUsageClientAuth {
			return true
		}
	}
	return false
}

const desktopLifetime = 5 * time.Hour

// OpenBao backdates ValidAfter. Bound remaining lifetime independently
// so the backdate allowance can never be used as extra time.
func validWindow(after, before, now uint64) bool {
	return after <= now && now < before && before-after <= uint64(desktopLifetime/time.Second)+60 &&
		before-now <= uint64(desktopLifetime/time.Second)
}

func desktopExtensions(forwarding bool) map[string]string {
	extensions := map[string]string{"permit-pty": ""}
	if forwarding {
		extensions["permit-port-forwarding"] = ""
	}
	return extensions
}

func (i issuer) verify(line, user string, key ssh.PublicKey, forwarding bool) error {
	pub, _, options, rest, err := ssh.ParseAuthorizedKey([]byte(line))
	cert, ok := pub.(*ssh.Certificate)
	if err != nil || !ok || len(options) != 0 || len(rest) != 0 || cert.CertType != ssh.UserCert ||
		len(cert.ValidPrincipals) != 1 || cert.ValidPrincipals[0] != user ||
		!bytes.Equal(cert.Key.Marshal(), key.Marshal()) || !bytes.Equal(cert.SignatureKey.Marshal(), i.ca.Marshal()) ||
		len(cert.CriticalOptions) != 0 || !validWindow(cert.ValidAfter, cert.ValidBefore, uint64(time.Now().Unix())) {
		return denied
	}
	if !maps.Equal(cert.Extensions, desktopExtensions(forwarding)) {
		return denied
	}
	return (&ssh.CertChecker{}).CheckCert(user, cert)
}

func (i issuer) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	if r.Method != "POST" || r.URL.Path != "/v1/enroll" || r.Header.Get("X-PIV-Window") != "fixed-5h" || r.TLS == nil || len(r.TLS.VerifiedChains) == 0 || r.Header.Get("Content-Type") != "application/json" {
		http.Error(w, "denied", 403)
		return
	}
	forwarding := r.Header.Get("X-PIV-Forwarding")
	if forwarding != "" && forwarding != "tcp-v1" {
		http.Error(w, "unsupported forwarding request", 400)
		return
	}
	var proof evidence
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 32768))
	dec.DisallowUnknownFields()
	if dec.Decode(&proof) != nil || dec.Decode(new(any)) != io.EOF {
		http.Error(w, "invalid proof", 400)
		return
	}
	email, key, err := i.authorize(r.TLS.VerifiedChains[0][0], proof)
	if err != nil {
		log.Print("enrollment: attestation rejected")
		http.Error(w, "identity or PIV proof rejected", 403)
		return
	}
	user, err := i.resolve(r.Context(), email)
	if err != nil || !login.MatchString(user) || user == "root" {
		log.Print("enrollment: membership rejected")
		http.Error(w, "SSH access denied by directory", 403)
		return
	}
	signed, err := i.sign(r.Context(), user, key, forwarding == "tcp-v1")
	if err != nil || i.verify(signed, user, key, forwarding == "tcp-v1") != nil {
		if err != nil {
			log.Print("enrollment: signing request failed")
		} else {
			log.Print("enrollment: unexpected signer response")
		}
		http.Error(w, "signer or certificate validation failed", 502)
		return
	}
	log.Print("enrollment: validated user certificate")
	w.Header().Set("Content-Type", "text/plain")
	io.WriteString(w, strings.TrimSpace(signed)+"\n")
}

func signer(cfg config, client *http.Client) func(context.Context, string, ssh.PublicKey, bool) (string, error) {
	return func(ctx context.Context, user string, key ssh.PublicKey, forwarding bool) (string, error) {
		token, err := os.ReadFile(cfg.TokenFile)
		if err != nil || len(bytes.TrimSpace(token)) == 0 {
			return "", denied
		}
		body, err := json.Marshal(map[string]any{"public_key": strings.TrimSpace(string(ssh.MarshalAuthorizedKey(key))), "valid_principals": user, "cert_type": "user", "ttl": "5h", "extensions": desktopExtensions(forwarding)})
		if err != nil {
			return "", err
		}
		req, err := http.NewRequestWithContext(ctx, "POST", cfg.SignURL, bytes.NewReader(body))
		if err != nil {
			return "", err
		}
		req.Header.Set("X-Vault-Token", strings.TrimSpace(string(token)))
		req.Header.Set("Content-Type", "application/json")
		response, err := client.Do(req)
		if err != nil {
			return "", err
		}
		defer response.Body.Close()
		var result struct {
			Data struct {
				Signed string `json:"signed_key"`
			}
		}
		if response.StatusCode != 200 || json.NewDecoder(io.LimitReader(response.Body, 65536)).Decode(&result) != nil {
			return "", denied
		}
		return result.Data.Signed, nil
	}
}

func read(path string) []byte {
	data, err := os.ReadFile(path)
	if err != nil {
		log.Fatal("cannot read configured file: ", path)
	}
	return data
}
func pool(path string) *x509.CertPool {
	roots := x509.NewCertPool()
	data := read(path)
	for len(bytes.TrimSpace(data)) > 0 {
		block, rest := pem.Decode(data)
		if block == nil || block.Type != "CERTIFICATE" {
			log.Fatal("invalid trust bundle")
		}
		cert, err := x509.ParseCertificate(block.Bytes)
		if err != nil || !cert.IsCA {
			log.Fatal("invalid trust anchor")
		}
		roots.AddCert(cert)
		data = rest
	}
	if len(roots.Subjects()) == 0 {
		log.Fatal("empty trust bundle")
	}
	return roots
}
func main() {
	if len(os.Args) != 2 {
		log.Fatal("usage: piv-issuer config.json")
	}
	var cfg config
	if json.Unmarshal(read(os.Args[1]), &cfg) != nil || cfg.Listen == "" {
		log.Fatal("invalid configuration")
	}
	endpoint, err := url.Parse(cfg.SignURL)
	if err != nil || endpoint.Scheme != "https" || endpoint.Hostname() == "" || endpoint.User != nil || !strings.Contains(endpoint.Path, "/sign/") {
		log.Fatal("invalid signer URL")
	}
	ca, _, _, _, err := ssh.ParseAuthorizedKey(read(cfg.SSHCA))
	if err != nil || ca.Type() != ssh.KeyAlgoED25519 {
		log.Fatal("require an Ed25519 SSH CA")
	}
	client := &http.Client{Timeout: 15 * time.Second, Transport: &http.Transport{TLSClientConfig: &tls.Config{RootCAs: pool(cfg.BaoCA), MinVersion: tls.VersionTLS12}}, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	app := issuer{roots: pool(cfg.PIVRoots), resolve: cfg.Kanidm.lookup(), ca: ca, sign: signer(cfg, client)}
	if cfg.PIVIntermediates != "" {
		app.intermediates = pool(cfg.PIVIntermediates)
	}
	// net/http uses the smallest of these three bounds for the mutual TLS
	// handshake. Windows smart-card prompts run inside this handshake.
	server := http.Server{Addr: cfg.Listen, Handler: app, ReadHeaderTimeout: 100 * time.Second, ReadTimeout: 110 * time.Second, WriteTimeout: 120 * time.Second, IdleTimeout: 30 * time.Second, MaxHeaderBytes: 16384,
		TLSConfig: &tls.Config{ClientAuth: tls.RequireAndVerifyClientCert, ClientCAs: pool(cfg.ClientCA), MinVersion: tls.VersionTLS12, SessionTicketsDisabled: true}}
	log.Fatal(server.ListenAndServeTLS(cfg.ServerCertificate, cfg.ServerKey))
}
