package main

import (
	"bytes"
	"context"
	"crypto"
	"crypto/ecdsa"
	"crypto/ed25519"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/rsa"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"encoding/json"
	"encoding/pem"
	"maps"
	"math/big"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"golang.org/x/crypto/ssh"
)

func TestFixedWindow(t *testing.T) {
	for _, v := range []struct {
		after, before, now uint64
		want               bool
	}{
		{970, 19000, 1000, true},
		{970, 19000, 18999, true},
		{970, 19000, 19000, false},
		{970, 19001, 1000, false},
		{939, 19000, 1000, false},
		{1001, 19000, 1000, false},
		{1100, 1000, 1200, false},
	} {
		if validWindow(v.after, v.before, v.now) != v.want {
			t.Errorf("wrong certificate limit: %+v", v)
		}
	}
}

func TestAttestedIssuance(t *testing.T) {
	now := time.Now()
	generate := func() *ecdsa.PrivateKey {
		k, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
		if err != nil {
			t.Fatal(err)
		}
		return k
	}
	issue := func(name string, key interface{ Public() crypto.PublicKey }, parent *x509.Certificate, signer *ecdsa.PrivateKey, ca bool, policy []byte) *x509.Certificate {
		template := &x509.Certificate{SerialNumber: big.NewInt(33), Subject: pkix.Name{CommonName: name}, NotBefore: now.Add(-time.Minute), NotAfter: now.Add(time.Hour), BasicConstraintsValid: true, IsCA: ca}
		if parent == nil {
			parent = template
		}
		if policy != nil {
			template.ExtraExtensions = []pkix.Extension{{Id: []int{1, 3, 6, 1, 4, 1, 41482, 3, 8}, Value: policy}}
		}
		if name == "user" {
			template.EmailAddresses = []string{"pilot@example.test"}
			template.ExtKeyUsage = []x509.ExtKeyUsage{x509.ExtKeyUsageClientAuth}
		}
		der, err := x509.CreateCertificate(rand.Reader, template, parent, key.Public(), signer)
		if err != nil {
			t.Fatal(err)
		}
		cert, err := x509.ParseCertificate(der)
		if err != nil {
			t.Fatal(err)
		}
		return cert
	}
	rootKey, deviceKey, card := generate(), generate(), generate()
	root := issue("test root", rootKey, nil, rootKey, true, nil)
	device := issue("test F9", deviceKey, root, rootKey, false, nil)
	identity := issue("user", card, root, rootKey, false, nil)
	makeProof := func(slot string, k *ecdsa.PrivateKey, policy []byte) evidence {
		return evidence{issue("YubiKey PIV Attestation "+slot, k, device, deviceKey, false, policy).Raw, device.Raw}
	}
	good := makeProof("9a", card, []byte{2, 1})
	_, private, _ := ed25519.GenerateKey(rand.Reader)
	ca, err := ssh.NewSignerFromKey(private)
	if err != nil {
		t.Fatal(err)
	}
	allowed := false
	app := issuer{roots: x509.NewCertPool(), resolve: func(_ context.Context, email string) (string, error) {
		if allowed && email == "pilot@example.test" {
			return "pilot", nil
		}
		return "", denied
	}, ca: ca.PublicKey()}
	app.roots.AddCert(root)
	rsaCard, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	rsaID := issue("user", rsaCard, root, rootKey, false, nil)
	rsaStatement := issue("YubiKey PIV Attestation 9a", rsaCard, device, deviceKey, false, []byte{2, 3})
	if _, rsaPub, err := app.authorize(rsaID, evidence{rsaStatement.Raw, device.Raw}); err != nil || rsaPub.Type() != ssh.KeyAlgoRSA {
		t.Fatal("PIV RSA2048 with cached touch rejected")
	}
	calls := 0
	app.sign = func(ctx context.Context, user string, key ssh.PublicKey, forwarding bool) (string, error) {
		calls++
		cert := &ssh.Certificate{CertType: ssh.UserCert, ValidPrincipals: []string{user}, Key: key, ValidAfter: uint64(now.Unix() - 15), ValidBefore: uint64(now.Unix() + 2700), Permissions: ssh.Permissions{Extensions: desktopExtensions(forwarding)}}
		if err := cert.SignCert(rand.Reader, ca); err != nil {
			return "", err
		}
		return string(ssh.MarshalAuthorizedKey(cert)), nil
	}
	requestWithForwarding := func(proof evidence, auth bool, forwarding string) *httptest.ResponseRecorder {
		data, _ := json.Marshal(proof)
		req := httptest.NewRequest("POST", "https://test.invalid/v1/enroll", bytes.NewReader(data))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("X-PIV-Window", "fixed-5h")
		if forwarding != "" {
			req.Header.Set("X-PIV-Forwarding", forwarding)
		}
		if auth {
			req.TLS = &tls.ConnectionState{VerifiedChains: [][]*x509.Certificate{{identity}}}
		}
		response := httptest.NewRecorder()
		app.ServeHTTP(response, req)
		return response
	}
	request := func(proof evidence, auth bool) *httptest.ResponseRecorder {
		return requestWithForwarding(proof, auth, "")
	}
	for label, proof := range map[string]evidence{
		"wrong slot":        makeProof("9c", card, []byte{2, 1}),
		"wrong key":         makeProof("9a", generate(), []byte{2, 1}),
		"no PIN":            makeProof("9a", card, []byte{1, 1}),
		"no policy":         makeProof("9a", card, nil),
		"wrong signer":      {good.Statement, root.Raw},
		"bad device":        {good.Statement, []byte{1}},
		"untrusted factory": {good.Statement, issue("test F9", deviceKey, nil, deviceKey, true, nil).Raw},
	} {
		if response := request(proof, true); response.Code != 403 {
			t.Errorf("accepted %s", label)
		}
	}
	if request(good, false).Code != 403 {
		t.Fatal("missing client auth accepted")
	}
	allowed = false
	if request(good, true).Code != 403 || calls != 0 {
		t.Fatal("unauthorized signing")
	}
	allowed = true
	if _, _, err := app.authorize(identity, makeProof("9d", card, []byte{2, 1})); err != nil {
		t.Fatal("matching 9d identity rejected", err)
	}
	for _, proof := range []evidence{makeProof("9d", generate(), []byte{2, 1}), makeProof("9d", card, []byte{1, 1})} {
		if _, _, err := app.authorize(identity, proof); err == nil {
			t.Fatal("accepted mismatched or PIN-free 9d")
		}
	}
	response := request(good, true)
	if response.Code != 200 || calls != 1 {
		t.Fatalf("issue failed %d", response.Code)
	}
	_, key, err := app.authorize(identity, good)
	if err != nil {
		t.Fatal(err)
	}
	line := response.Body.String()
	forwarded := requestWithForwarding(good, true, "tcp-v1")
	if forwarded.Code != 200 || app.verify(forwarded.Body.String(), "pilot", key, true) != nil {
		t.Fatal("forwarding request did not receive the requested extension")
	}
	if app.verify(forwarded.Body.String(), "pilot", key, false) == nil ||
		app.verify(line, "pilot", key, true) == nil ||
		requestWithForwarding(good, true, "unknown").Code != 400 {
		t.Fatal("accepted an unexpected forwarding profile")
	}
	// Exercise the real OpenBao HTTP adapter without sending data to a live mount.
	tokenFile := t.TempDir() + "/token"
	if err := os.WriteFile(tokenFile, []byte("fixture-token\n"), 0600); err != nil {
		t.Fatal(err)
	}
	bao := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var request struct {
			Key        string            `json:"public_key"`
			Principal  string            `json:"valid_principals"`
			Type       string            `json:"cert_type"`
			TTL        string            `json:"ttl"`
			Extensions map[string]string `json:"extensions"`
		}
		if r.Method != "POST" || r.URL.Path != "/v1/ssh/sign/piv" || r.Header.Get("X-Vault-Token") != "fixture-token" ||
			json.NewDecoder(r.Body).Decode(&request) != nil || request.Key != strings.TrimSpace(string(ssh.MarshalAuthorizedKey(key))) ||
			request.Principal != "pilot" || request.Type != "user" || request.TTL != "5h" {
			http.Error(w, "bad signer request", 400)
			return
		}
		switch {
		case maps.Equal(request.Extensions, desktopExtensions(false)):
			json.NewEncoder(w).Encode(map[string]any{"data": map[string]string{"signed_key": line}})
		case maps.Equal(request.Extensions, desktopExtensions(true)):
			json.NewEncoder(w).Encode(map[string]any{"data": map[string]string{"signed_key": forwarded.Body.String()}})
		default:
			http.Error(w, "unexpected extensions", 400)
		}
	}))
	defer bao.Close()
	app.sign = signer(config{TokenFile: tokenFile, SignURL: bao.URL + "/v1/ssh/sign/piv"}, bao.Client())
	if request(good, true).Code != 200 {
		t.Fatal("mock OpenBao request failed")
	}
	if requestWithForwarding(good, true, "tcp-v1").Code != 200 {
		t.Fatal("mock OpenBao forwarding request failed")
	}
	_, wrong, _ := ed25519.GenerateKey(rand.Reader)
	wrongCA, _ := ssh.NewSignerFromKey(wrong)
	app.ca = wrongCA.PublicKey()
	if request(good, true).Code != 502 {
		t.Fatal("unauthorized signing CA")
	}
	app.ca = ca.PublicKey()
	if app.verify(line, "other", key, false) == nil {
		t.Fatal("wrong principal")
	}
	if path := os.Getenv("PUBLIC_SSH_TEST_VECTOR"); path != "" {
		fixture, _ := json.Marshal([]string{line, string(ssh.MarshalAuthorizedKey(key)), string(ssh.MarshalAuthorizedKey(ca.PublicKey()))})
		if err := os.WriteFile(path, fixture, 0600); err != nil {
			t.Fatal(err)
		}
	}
	if path := os.Getenv("PUBLIC_SSH_FORWARDING_TEST_VECTOR"); path != "" {
		fixture, _ := json.Marshal([]string{forwarded.Body.String(), string(ssh.MarshalAuthorizedKey(key)), string(ssh.MarshalAuthorizedKey(ca.PublicKey()))})
		if err := os.WriteFile(path, fixture, 0600); err != nil {
			t.Fatal(err)
		}
	}
}

func TestOptionalHardwareProof(t *testing.T) {
	dir := os.Getenv("PIV_PROOF_DIR")
	if dir == "" {
		t.Skip("set PIV_PROOF_DIR to test public card metadata")
	}
	files, err := filepath.Glob(filepath.Join(dir, "yubico*"))
	if err != nil || len(files) != 2 {
		t.Fatal("vendor bundles unavailable")
	}
	app := issuer{roots: pool(files[0]), intermediates: pool(files[1])}
	readPublic := func(file string) []byte {
		data, err := os.ReadFile(filepath.Join(dir, file))
		if err != nil {
			t.Fatal(err)
		}
		cert, _ := pem.Decode(data)
		if cert == nil {
			t.Fatal("bad public certificate")
		}
		return cert.Bytes
	}
	proof := evidence{readPublic("card-9a-proof.pem"), readPublic("card-device.pem")}
	fixture, err := x509.ParseCertificate(proof.Statement)
	if err != nil {
		t.Fatal(err)
	}
	// Exercise the public-key comparison and production attestation checks only.
	// This is not an authenticated TLS handshake or a signing request.
	fixture.ExtKeyUsage = []x509.ExtKeyUsage{x509.ExtKeyUsageClientAuth}
	fixture.EmailAddresses = []string{"pilot@example.test"}
	if _, _, err = app.authorize(fixture, proof); err != nil {
		t.Fatal("production attestation not accepted")
	}
}
