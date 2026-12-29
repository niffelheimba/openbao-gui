package main

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"time"
)

type directoryConfig struct {
	URL, CA, TokenFile, GroupUUID string
}

type entry struct {
	Attrs map[string][]string `json:"attrs"`
}

func (e entry) one(field string) string {
	values := e.Attrs[field]
	if len(values) != 1 {
		return ""
	}
	return values[0]
}

var uuid = regexp.MustCompile("^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$")

type directory struct {
	base, group, tokenFile string
	client                 *http.Client
}

func (c directoryConfig) lookup() func(context.Context, string) (string, error) {
	u, err := url.Parse(c.URL)
	if err != nil || u.Scheme != "https" || u.Hostname() == "" || u.User != nil || u.RawQuery != "" || u.Fragment != "" || (u.Path != "" && u.Path != "/") || !uuid.MatchString(c.GroupUUID) || c.TokenFile == "" {
		log.Fatal("Kanidm requires an HTTPS origin, read-only token file and admin group UUID")
	}
	d := directory{base: strings.TrimSuffix(c.URL, "/"), group: c.GroupUUID, tokenFile: c.TokenFile,
		client: &http.Client{Timeout: 5 * time.Second, Transport: &http.Transport{TLSClientConfig: &tls.Config{RootCAs: pool(c.CA), MinVersion: tls.VersionTLS12}}, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}}
	return d.resolve
}

func (d directory) get(ctx context.Context, path, token string, out any) error {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, d.base+path, nil)
	if err != nil {
		return denied
	}
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Cache-Control", "no-cache, no-store")
	res, err := d.client.Do(req)
	if err != nil {
		return denied
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return denied
	}
	buf, err := io.ReadAll(io.LimitReader(res.Body, 4<<20))
	if err != nil || len(buf) >= 4<<20 || json.Unmarshal(buf, out) != nil {
		return denied
	}
	return nil
}

func active(person entry, now time.Time) bool {
	gid, err := strconv.ParseUint(person.one("gidnumber"), 10, 32)
	if err != nil || gid == 0 {
		return false
	}
	for _, attr := range []string{"account_valid_from", "account_expire"} {
		if _, ok := person.Attrs[attr]; !ok {
			continue
		}
		t, err := time.Parse(time.RFC3339, person.one(attr))
		if err != nil || (attr == "account_valid_from" && now.Before(t)) || (attr == "account_expire" && !now.Before(t)) {
			return false
		}
	}
	return true
}

// Resolve the certificate SAN before testing membership. Never derive the
// principal by chopping the domain off the address or trusting a client name.
func (d directory) resolve(ctx context.Context, email string) (string, error) {
	raw, err := os.ReadFile(d.tokenFile)
	token := strings.TrimSpace(string(raw))
	if err != nil || token == "" || email == "" {
		return "", denied
	}
	var people []entry
	if d.get(ctx, "/v1/person", token, &people) != nil {
		return "", denied
	}
	var found entry
	for _, person := range people {
		for index, address := range person.Attrs["mail"] {
			if strings.EqualFold(address, email) {
				if index != 0 || found.Attrs != nil {
					return "", denied
				}
				found = person
			}
		}
	}
	user, id, spn := found.one("name"), found.one("uuid"), found.one("spn")
	if !login.MatchString(user) || user == "root" || !uuid.MatchString(id) || !strings.HasPrefix(spn, user+"@") || !active(found, time.Now()) {
		return "", denied
	}
	var group entry
	if d.get(ctx, "/v1/group/"+d.group, token, &group) != nil || group.one("uuid") != d.group {
		return "", denied
	}
	for _, field := range []string{"member", "dynmember"} {
		members := group.Attrs[field]
		if slices.Contains(members, id) || slices.Contains(members, spn) {
			return user, nil
		}
	}
	return "", denied
}
