package main

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func TestLiveGroupAuthorization(t *testing.T) {
	const id = "11111111-1111-4111-8111-111111111111"
	const groupID = "22222222-2222-4222-8222-222222222222"
	const address = "pilot@example.test"
	token := filepath.Join(t.TempDir(), "read-only")
	if err := os.WriteFile(token, []byte("fixture"), 0600); err != nil {
		t.Fatal(err)
	}
	attrs := map[string][]string{"name": {"pilot"}, "gidnumber": {"1055"}, "spn": {"pilot@example.test"}, "mail": {address}, "uuid": {id}}
	people := []entry{{Attrs: attrs}}
	group := entry{Attrs: map[string][]string{"uuid": {groupID}, "member": {id}}}
	offline := false
	srv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != "GET" || r.Header.Get("Authorization") != "Bearer fixture" || offline {
			w.WriteHeader(503)
			return
		}
		switch r.URL.Path {
		case "/v1/person":
			json.NewEncoder(w).Encode(people)
		case "/v1/group/" + groupID:
			json.NewEncoder(w).Encode(group)
		default:
			w.WriteHeader(404)
		}
	}))
	defer srv.Close()
	directory := directory{srv.URL, groupID, token, srv.Client()}
	check := func(label string, want bool) {
		t.Helper()
		user, err := directory.resolve(context.Background(), address)
		if want && (err != nil || user != "pilot") || !want && (err == nil || user != "") {
			t.Fatalf("%s: principal %q, err %v", label, user, err)
		}
	}
	check("direct UUID", true)
	delete(group.Attrs, "member")
	check("removal denies next renewal", false)
	group.Attrs["member"] = []string{"pilot"}
	check("bare name insufficient", false)
	group.Attrs["member"] = []string{"pilot@elsewhere.invalid"}
	check("wrong realm", false)
	group.Attrs["member"] = []string{"pilot@example.test"}
	check("SPN", true)
	group.Attrs["uuid"] = []string{id}
	check("different group", false)
	group.Attrs["uuid"] = []string{groupID}
	people = append(people, people[0])
	check("ambiguous identity", false)
	people = people[:1]
	attrs["mail"] = []string{"other@example.test", address}
	check("alias", false)
	attrs["mail"] = []string{address}
	attrs["account_expire"] = []string{time.Now().Add(-time.Minute).Format(time.RFC3339)}
	check("expired", false)
	delete(attrs, "account_expire")
	attrs["account_valid_from"] = []string{time.Now().Add(time.Hour).Format(time.RFC3339)}
	check("inactive", false)
	delete(attrs, "account_valid_from")
	delete(attrs, "gidnumber")
	check("missing Unix attributes", false)
	attrs["gidnumber"] = []string{"1055"}
	offline = true
	check("no offline fallback", false)
}
