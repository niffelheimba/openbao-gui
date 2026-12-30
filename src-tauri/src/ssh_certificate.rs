use crate::certificates::{list_yubikey_certificates, native_piv};
use crate::error::{AppError, AppResult};
use base64::{engine::general_purpose::STANDARD, Engine};
use serde::{Deserialize, Serialize};
use std::{
    path::Path,
    time::{SystemTime, UNIX_EPOCH},
};

const RSA_USER_CERT: &str = "ssh-rsa-cert-v01@openssh.com";
const CERT: &str = "ecdsa-sha2-nistp256-cert-v01@openssh.com";
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Settings {
    endpoint: String,
    ca: String,
}
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Status {
    enabled: bool,
    principal: Option<String>,
    expires: Option<u64>,
    path: Option<String>,
}

fn invalid() -> AppError {
    AppError::Certificate("SSH certificate verification failed. Check the pinned CA, card, account and validity period.".into())
}

struct Reader<'a>(&'a [u8]);
impl<'a> Reader<'a> {
    fn take(&mut self, n: usize) -> Option<&'a [u8]> {
        let (value, rest) = self.0.split_at_checked(n)?;
        self.0 = rest;
        Some(value)
    }
    fn number(&mut self) -> Option<u32> {
        Some(u32::from_be_bytes(self.take(4)?.try_into().ok()?))
    }
    fn time(&mut self) -> Option<u64> {
        Some(u64::from_be_bytes(self.take(8)?.try_into().ok()?))
    }
    fn field(&mut self) -> Option<&'a [u8]> {
        let n = self.number()?;
        self.take(n as usize)
    }
}
fn decode(line: &str, kind: &str) -> Option<Vec<u8>> {
    if line.len() > 16384 || line.trim().contains(['\r', '\n', '\0']) {
        return None;
    }
    let mut fields = line.split_whitespace();
    if fields.next()? != kind {
        return None;
    }
    STANDARD.decode(fields.next()?).ok()
}

// Verify the wire signature over the exact bytes up through signature_key.
fn verify(line: &str, key: &str, ca: &str, now: u64) -> Option<(String, u64)> {
    let (kind, algorithm) = match key.split_whitespace().next()? {
        "ssh-rsa" => (RSA_USER_CERT, "ssh-rsa"),
        "ecdsa-sha2-nistp256" => (CERT, "ecdsa-sha2-nistp256"),
        _ => return None,
    };
    let blob = decode(line, kind)?;
    let raw = decode(key, algorithm)?;
    let trusted = decode(ca, "ssh-ed25519")?;
    let mut authority = Reader(&trusted);
    if authority.field()? != b"ssh-ed25519" {
        return None;
    }
    let ed = authority.field()?;
    if !authority.0.is_empty() || ed.len() != 32 {
        return None;
    }
    let mut input = Reader(&blob);
    if input.field()? != kind.as_bytes() {
        return None;
    }
    input.field()?; // nonce
    let mut identity = Reader(&raw);
    if identity.field()? != algorithm.as_bytes()
        || input.field()? != identity.field()?
        || input.field()? != identity.field()?
        || !identity.0.is_empty()
    {
        return None;
    }
    input.time()?; // serial
    if input.number()? != 1 {
        return None;
    }
    input.field()?; // key ID
    let mut names = Reader(input.field()?);
    let user = std::str::from_utf8(names.field()?).ok()?;
    if !names.0.is_empty()
        || user.is_empty()
        || user == "root"
        || user.starts_with('-')
        || !user
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || b"_-".contains(&c))
    {
        return None;
    }
    let start = input.time()?;
    let end = input.time()?;
    if now < start || now >= end || end.checked_sub(start)? > 3300 || !input.field()?.is_empty() {
        return None;
    }
    let mut extensions = Reader(input.field()?);
    if !extensions.0.is_empty()
        && (extensions.field()? != b"permit-pty"
            || !extensions.field()?.is_empty()
            || !extensions.0.is_empty())
    {
        return None;
    }
    if !input.field()?.is_empty() || input.field()? != trusted {
        return None;
    }
    let signed = &blob[..blob.len() - input.0.len()];
    let mut sig = Reader(input.field()?);
    if !input.0.is_empty() || sig.field()? != b"ssh-ed25519" {
        return None;
    }
    ring::signature::UnparsedPublicKey::new(&ring::signature::ED25519, ed)
        .verify(signed, sig.field()?)
        .ok()?;
    if !sig.0.is_empty() {
        return None;
    }
    Some((user.to_owned(), end))
}

fn settings() -> AppResult<Settings> {
    use winreg::{
        enums::{HKEY_LOCAL_MACHINE, KEY_READ, KEY_WOW64_64KEY},
        RegKey,
    };
    let root = RegKey::predef(HKEY_LOCAL_MACHINE);
    match root.open_subkey_with_flags(r"SOFTWARE\Northlake\PivIssuer", KEY_READ | KEY_WOW64_64KEY) {
        Ok(policy) => Ok(Settings {
            endpoint: policy.get_value("Endpoint").map_err(|_| invalid())?,
            ca: policy.get_value("CA").map_err(|_| invalid())?,
        }),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => {
            serde_json::from_str(include_str!("../resources/ssh-issuer.json"))
                .map_err(|_| invalid())
        }
        Err(_) => Err(invalid()),
    }
}
fn now() -> AppResult<u64> {
    Ok(SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_err(|_| AppError::Internal)?
        .as_secs())
}

pub fn checked(line: &str, key: &str) -> AppResult<(String, u64)> {
    verify(line, key, &settings()?.ca, now()?).ok_or_else(invalid)
}

pub fn installed() -> AppResult<std::path::PathBuf> {
    let home = std::env::var_os("USERPROFILE").ok_or(AppError::Internal)?;
    Ok(Path::new(&home).join(".ssh").join("northlake-9a-cert.pub"))
}

fn save(path: &Path, contents: &str) -> AppResult<()> {
    let mut temp = tempfile::NamedTempFile::new_in(path.parent().ok_or(AppError::Internal)?)
        .map_err(|_| AppError::Internal)?;
    use std::io::Write;
    writeln!(temp, "{}", contents.trim()).map_err(|_| AppError::Internal)?;
    temp.persist(path).map_err(|_| {
        AppError::Certificate("Cannot save public SSH files in your .ssh directory.".into())
    })?;
    Ok(())
}

// WinCryptSSHAgent replaces its advertised identity using public certificate
// aliases named for the Windows X.509 serial. Opt in on this PC only. Do not
// create arbitrary files or replace aliases belonging to an unrelated identity.
fn sync_agent(cert: &Path, line: &str, previous: Option<&str>) -> AppResult<()> {
    let dir = cert.parent().ok_or_else(invalid)?;
    let list = dir.join("northlake-9a-wincrypt.txt");
    let ids = match std::fs::read_to_string(list) {
        Ok(s) => s,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(()),
        Err(_) => return Err(invalid()),
    };
    let home = dir.parent().ok_or_else(invalid)?;
    if ids.lines().count() > 2 || ids.is_empty() {
        return Err(invalid());
    }
    for id in ids.lines() {
        if id.is_empty() || id.len() > 49 || !id.bytes().all(|c| c.is_ascii_digit()) {
            return Err(invalid());
        }
        let alias = home.join(format!("{id}-cert.pub"));
        let meta = std::fs::symlink_metadata(&alias).map_err(|_| invalid())?;
        if !meta.is_file() || meta.len() > 16384 {
            return Err(invalid());
        }
        let old = std::fs::read_to_string(&alias).map_err(|_| invalid())?;
        if old.trim() == line.trim() {
            continue;
        }
        if previous.map(str::trim) != Some(old.trim()) {
            return Err(invalid());
        }
        save(&alias, line)?;
    }
    Ok(())
}

fn enroll(mut key: String, issue: bool, automatic: Option<&str>) -> AppResult<Status> {
    let config = settings()?;
    let mut status = Status {
        enabled: false,
        principal: None,
        expires: None,
        path: None,
    };
    if config.endpoint.is_empty() && config.ca.is_empty() && !issue {
        return Ok(status);
    }
    let endpoint = url::Url::parse(&config.endpoint).map_err(|_| invalid())?;
    if !endpoint.username().is_empty()
        || endpoint.password().is_some()
        || endpoint.query().is_some()
        || endpoint.fragment().is_some()
        || endpoint.scheme() != "https"
        || endpoint.path() != "/v1/enroll"
        || decode(&config.ca, "ssh-ed25519").is_none()
    {
        return Err(invalid());
    }
    status.enabled = true;
    let dest = installed()?;
    let _lock = if issue {
        Some(lock_destination(&dest)?)
    } else {
        None
    };
    if let Some(principal) = automatic {
        if fresh_for(&dest, &config.ca, principal, now()?) {
            return Ok(status);
        }
    }
    let line = if issue {
        let card = list_yubikey_certificates()?;
        if automatic.is_some() {
            key = card
                .iter()
                .find(|c| c.slot == "9a")
                .and_then(|c| c.ssh_public_key.clone())
                .ok_or_else(invalid)?;
        }
        if !card
            .iter()
            .any(|c| c.slot == "9a" && c.ssh_public_key.as_ref() == Some(&key))
        {
            return Err(invalid());
        }
        let dir = tempfile::tempdir().map_err(|_| AppError::Internal)?;
        let out = dir.path().join("signed.pub");
        native_piv(&[
            if automatic.is_some() {
                "ssh-ensure"
            } else {
                "ssh"
            },
            "9a",
            &config.endpoint,
            out.to_str().ok_or(AppError::Internal)?,
        ])?;
        std::fs::read_to_string(out).map_err(|_| invalid())?
    } else {
        match std::fs::read_to_string(&dest) {
            Ok(line) => line,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(status),
            Err(_) => return Err(invalid()),
        }
    };
    let (user, end) = checked(&line, &key)?;
    if automatic.is_some_and(|expected| expected != user) {
        return Err(invalid());
    }
    if issue {
        std::fs::create_dir_all(dest.parent().ok_or(AppError::Internal)?)
            .map_err(|_| AppError::Internal)?;
        let previous = std::fs::read_to_string(&dest).ok();
        save(&dest.with_file_name("northlake-9a.pub"), &key)?;
        let encoded = line.split_whitespace().nth(1).ok_or_else(invalid)?;
        let wire = format!(
            "{} {encoded}",
            line.split_whitespace().next().ok_or_else(invalid)?
        );
        sync_agent(&dest, &wire, previous.as_deref())?;
        save(
            &dest,
            &format!(
                "{} {encoded}",
                line.split_whitespace().next().ok_or_else(invalid)?
            ),
        )?;
    }
    status.principal = Some(user);
    status.expires = Some(end);
    status.path = Some(dest.display().to_string());
    Ok(status)
}

// Serialize concurrent ssh.exe processes. A crashed process releases the Windows file handle.
fn lock_destination(dest: &Path) -> AppResult<std::fs::File> {
    use std::os::windows::fs::OpenOptionsExt;
    let dir = dest.parent().ok_or(AppError::Internal)?;
    std::fs::create_dir_all(dir).map_err(|_| AppError::Internal)?;
    let start = std::time::Instant::now();
    loop {
        match std::fs::OpenOptions::new()
            .read(true)
            .write(true)
            .create(true)
            .truncate(false)
            .share_mode(0)
            .open(dir.join("northlake-9a.lock"))
        {
            Ok(file) => return Ok(file),
            Err(e) if e.raw_os_error() == Some(32) && start.elapsed().as_secs() < 100 => {
                std::thread::sleep(std::time::Duration::from_millis(200))
            }
            Err(_) => return Err(invalid()),
        }
    }
}

fn fresh_for(dest: &Path, ca: &str, user: &str, current: u64) -> bool {
    let public = dest.with_file_name("northlake-9a.pub");
    let Ok(key) = std::fs::read_to_string(public) else {
        return false;
    };
    let Ok(line) = std::fs::read_to_string(dest) else {
        return false;
    };
    verify(&line, &key, ca, current)
        .is_some_and(|(name, end)| name == user && end.saturating_sub(current) > 300)
}

// Windows OpenSSH Match exec hook. No host strings, shell input or PINs are passed here.
pub fn ensure_ssh(user: &str) -> i32 {
    if user.is_empty()
        || user.len() > 63
        || user == "root"
        || !user
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || c == b'-' || c == b'_')
    {
        return 2;
    }
    match enroll(String::new(), true, Some(user)) {
        Ok(_) => 0,
        Err(AppError::Certificate(reason)) => {
            eprintln!("PIV SSH renewal: {reason}");
            1
        }
        Err(_) => 1,
    }
}

#[tauri::command]
pub async fn ssh_certificate(key: String, issue: bool) -> AppResult<Status> {
    let _guard = crate::CARD_WRITE.try_lock().map_err(|_| {
        AppError::Certificate("Card busy. Retry after the current operation.".into())
    })?;
    tokio::task::spawn_blocking(move || enroll(key, issue, None))
        .await
        .map_err(|_| AppError::Internal)?
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn verify_go_issuer_fixture() {
        let [line, key, ca]: [String; 3] =
            serde_json::from_str(include_str!("../../ssh-issuer/public-test-vector.json")).unwrap();
        let blob = decode(&line, CERT).unwrap();
        let mut reader = Reader(&blob);
        for _ in 0..4 {
            reader.field().unwrap();
        }
        reader.time().unwrap();
        reader.number().unwrap();
        reader.field().unwrap();
        reader.field().unwrap();
        let start = reader.time().unwrap();
        let end = reader.time().unwrap();
        assert_eq!(verify(&line, &key, &ca, start), Some(("pilot".into(), end)));
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("cert.pub");
        assert!(!fresh_for(&path, &ca, "pilot", start));
        save(&path, &line).unwrap();
        save(&path.with_file_name("northlake-9a.pub"), &key).unwrap();
        assert!(fresh_for(&path, &ca, "pilot", end - 301));
        assert!(!fresh_for(&path, &ca, "other", start));
        assert!(!fresh_for(&path, &ca, "pilot", end - 300));
        assert!(!fresh_for(&path, &ca, "pilot", end));
        assert!(!fresh_for(&path, &key, "pilot", start));
        assert!(verify(&line, &key, &ca, start - 1).is_none());
        assert!(verify(&line, &key, &ca, end).is_none());
        assert!(verify(&line, &key, &key, start).is_none());
        assert!(verify(&line, &ca, &ca, start).is_none());
        let mut modified = blob;
        modified[60] ^= 1;
        let forged = format!("{CERT} {}", STANDARD.encode(&modified));
        assert!(verify(&forged, &key, &ca, start).is_none());
        for length in 0..modified.len() {
            let short = format!("{CERT} {}", STANDARD.encode(&modified[..length]));
            assert!(verify(&short, &key, &ca, start).is_none());
        }
    }

    #[test]
    #[ignore = "Optional pilot CA and real public attestation directory"]
    fn verify_public_card_issuance() {
        let base = std::path::PathBuf::from(std::env::var_os("NORTHLAKE_PILOT_PUBLIC").unwrap());
        let contents = |name: &str| std::fs::read_to_string(base.join(name)).unwrap();
        let card = crate::certificates::ssh_from_piv(&contents("current-9a.pem"))
            .expect("expired card key should parse");
        assert_eq!(
            card,
            contents("pilot-key.pub").trim(),
            "wrong agent public key"
        );
        let cert = contents("pilot-signed-9a.pub");
        let ca = contents("PIV-SSH-CA.pub");
        let (user, _) =
            verify(&cert, &card, &ca, now().unwrap()).expect("verify user signature and lifetime");
        assert_eq!(user, "nicholas");
        let output = tempfile::tempdir().unwrap();
        let file = output.path().join("card-cert.pub");
        save(&file, &cert).unwrap();
        let key = file.with_file_name("northlake-9a.pub");
        save(&key, &card).unwrap();
        assert!(fresh_for(&file, &ca, &user, now().unwrap()));
    }
    #[test]
    fn windows_agent_aliases_track_renewal_without_replacing_other_identities() {
        let temp = tempfile::tempdir().unwrap();
        let dir = temp.path().join(".ssh");
        std::fs::create_dir_all(&dir).unwrap();
        let cert = dir.join("card-cert.pub");
        let optin = dir.join("northlake-9a-wincrypt.txt");
        let file = temp.path().join("445-cert.pub");
        sync_agent(&cert, "new", None).unwrap();
        assert!(!file.exists());
        std::fs::write(&optin, "445\n").unwrap();
        assert!(sync_agent(&cert, "new", None).is_err());
        save(&file, "old").unwrap();
        assert!(sync_agent(&cert, "new", Some("wrong")).is_err());
        assert_eq!(std::fs::read_to_string(&file).unwrap().trim(), "old");
        sync_agent(&cert, "new", Some("old")).unwrap();
        assert_eq!(std::fs::read_to_string(&file).unwrap().trim(), "new");
        std::fs::write(&optin, "../outside\n").unwrap();
        assert!(sync_agent(&cert, "invalid", Some("new")).is_err());
        assert!(!temp.path().join("outside-cert.pub").exists());
    }
}
