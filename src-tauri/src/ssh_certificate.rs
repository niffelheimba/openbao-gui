use crate::certificates::list_yubikey_certificates;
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
    if now < start || now >= end || end.checked_sub(start)? > 18060 || !input.field()?.is_empty() {
        return None;
    }
    let mut extensions = Reader(input.field()?);
    let mut previous: &[u8] = b"";
    while !extensions.0.is_empty() {
        let name = extensions.field()?;
        if !matches!(name, b"permit-pty" | b"permit-port-forwarding")
            || name <= previous
            || !extensions.field()?.is_empty()
        {
            return None;
        }
        previous = name;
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

pub fn installed(slot: &str) -> AppResult<std::path::PathBuf> {
    if !matches!(slot, "9a" | "9d") {
        return Err(invalid());
    }
    let home = std::env::var_os("USERPROFILE").ok_or(AppError::Internal)?;
    Ok(Path::new(&home)
        .join(".ssh")
        .join(format!("northlake-{slot}-cert.pub")))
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

// The signing child's stdin is a private lifetime handle for the tray.
use std::io::{Read, Write};
use std::process::{Child, Command, Stdio};

struct DesktopAgent(Child);
impl Drop for DesktopAgent {
    fn drop(&mut self) {
        drop(self.0.stdin.take());
        // Do not leave a signer alive behind a dismissed tray or blocked card.
        if self.0.try_wait().ok().flatten().is_none() {
            let _ = self.0.kill();
        }
        let _ = self.0.wait();
    }
}
static TRAY_AGENT: std::sync::Mutex<Option<DesktopAgent>> = std::sync::Mutex::new(None);
static GENERATION: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);

#[tauri::command]
pub fn lock_ssh() {
    let mut owner = TRAY_AGENT.lock().unwrap_or_else(|e| e.into_inner());
    GENERATION.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
    owner.take();
}

#[tauri::command]
pub fn ssh_unlocked() -> bool {
    let mut owner = TRAY_AGENT.lock().unwrap_or_else(|e| e.into_inner());
    if let Some(agent) = owner.as_mut() {
        if matches!(agent.0.try_wait(), Ok(None)) {
            return true;
        }
        owner.take();
    }
    false
}

impl DesktopAgent {
    fn start(slot: &str, url: &str, output: &Path) -> AppResult<Self> {
        use std::os::windows::process::CommandExt;
        let exe = std::env::current_exe()
            .map_err(|_| AppError::Internal)?
            .with_file_name("Northlake.Piv.exe");
        let mut agent = Self(
            Command::new(exe)
                .args(["ssh", slot, url, output.to_str().ok_or_else(invalid)?])
                .creation_flags(0x08000000)
                .stdin(Stdio::piped())
                .stdout(Stdio::piped())
                .stderr(Stdio::null())
                .spawn()
                .map_err(|_| AppError::Internal)?,
        );
        if agent.signal(b"issued").is_err() {
            let result = agent.0.wait().map_err(|_| AppError::Internal)?;
            if result.code() == Some(2) {
                return Err(AppError::Cancelled);
            }
            return Err(AppError::Certificate(
                crate::certificates::piv_error(result.code()).into(),
            ));
        }
        Ok(agent)
    }

    fn signal(&mut self, expected: &[u8]) -> AppResult<()> {
        let out = self.0.stdout.as_mut().ok_or_else(invalid)?;
        for byte in expected.iter().chain([&b'\r', &b'\n']) {
            let mut part = [0; 1];
            out.read_exact(&mut part).map_err(|_| invalid())?;
            if *byte != part[0] {
                return Err(invalid());
            }
        }
        Ok(())
    }

    fn activate(mut self, wire: &str, generation: u64) -> AppResult<()> {
        let mut owner = TRAY_AGENT.lock().map_err(|_| invalid())?;
        if GENERATION.load(std::sync::atomic::Ordering::SeqCst) != generation {
            return Err(invalid());
        }
        writeln!(self.0.stdin.as_mut().ok_or_else(invalid)?, "{wire}").map_err(|_| invalid())?;
        self.signal(b"ready").map_err(|_| {
            AppError::Certificate(
                "SSH agent unavailable. Close other tray instances and try again.".into(),
            )
        })?;
        *owner = Some(self);
        Ok(())
    }
}
fn enroll(key: String, issue: bool, slot: &str, expected: Option<&str>) -> AppResult<Status> {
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
    let dest = installed(slot)?;
    let _lock = if issue {
        Some(lock_destination(&dest, "northlake-9a.lock")?)
    } else {
        None
    };
    let generation = GENERATION.load(std::sync::atomic::Ordering::SeqCst);
    let mut pending = None;
    let dir;
    let line = if issue {
        if pipe_live() {
            return Err(AppError::Certificate(
                "SSH is already unlocked. Lock it before starting a new window.".into(),
            ));
        }
        let card = list_yubikey_certificates()?;
        if !card
            .iter()
            .any(|c| c.slot == slot && c.ssh_public_key.as_ref() == Some(&key))
        {
            return Err(invalid());
        }
        dir = tempfile::tempdir().map_err(|_| AppError::Internal)?;
        let out = dir.path().join("signed.pub");
        pending = Some(DesktopAgent::start(slot, &config.endpoint, &out)?);
        std::fs::read_to_string(out).map_err(|_| invalid())?
    } else {
        match std::fs::read_to_string(&dest) {
            Ok(line) => line,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(status),
            Err(_) => return Err(invalid()),
        }
    };
    let (user, end) = match checked(&line, &key) {
        Ok(verified) => verified,
        Err(error) => {
            // After card rotation the saved certificate can still be valid
            // for the previous key. Show a locked slot until a fresh unlock;
            // never present the old identity as verified for the new card key.
            if !issue
                && std::fs::read_to_string(public_path(&dest))
                    .is_ok_and(|old_key| checked(&line, &old_key).is_ok())
            {
                return Ok(status);
            }
            return Err(error);
        }
    };
    if expected.is_some_and(|name| name != user) {
        return Err(invalid());
    }
    if issue {
        std::fs::create_dir_all(dest.parent().ok_or(AppError::Internal)?)
            .map_err(|_| AppError::Internal)?;
        save(&public_path(&dest), &key)?;
        let encoded = line.split_whitespace().nth(1).ok_or_else(invalid)?;
        let wire = format!(
            "{} {encoded}",
            line.split_whitespace().next().ok_or_else(invalid)?
        );
        save(&dest, &wire)?;
        pending
            .take()
            .ok_or_else(invalid)?
            .activate(&wire, generation)?;
    }
    status.principal = Some(user);
    status.expires = Some(end);
    status.path = Some(dest.display().to_string());
    Ok(status)
}

// Serialize concurrent ssh.exe processes. A crashed process releases the Windows file handle.
fn lock_destination(dest: &Path, name: &str) -> AppResult<std::fs::File> {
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
            .open(dir.join(name))
        {
            Ok(file) => return Ok(file),
            Err(e) if e.raw_os_error() == Some(32) && start.elapsed().as_secs() < 100 => {
                std::thread::sleep(std::time::Duration::from_millis(200))
            }
            Err(_) => return Err(invalid()),
        }
    }
}

// Clock-only preflight. It must never issue a replacement or ask for a PIN.
fn public_path(dest: &Path) -> std::path::PathBuf {
    let name = dest.file_name().unwrap_or_default().to_string_lossy();
    dest.with_file_name(if name == "northlake-9d-cert.pub" {
        "northlake-9d.pub"
    } else {
        "northlake-9a.pub"
    })
}
fn fresh_for(dest: &Path, ca: &str, user: &str, current: u64) -> bool {
    let public = public_path(&dest);
    let Ok(key) = std::fs::read_to_string(public) else {
        return false;
    };
    let Ok(line) = std::fs::read_to_string(dest) else {
        return false;
    };
    verify(&line, &key, ca, current).is_some_and(|(name, end)| name == user && end > current)
}

// Windows OpenSSH Match exec hook. No host strings, shell input or PINs are passed here.
fn pipe_live() -> bool {
    std::fs::read_dir(r"\\.\pipe\").ok().is_some_and(|items| {
        items
            .flatten()
            .any(|f| f.file_name().eq_ignore_ascii_case("northlake-piv-ssh-v1"))
    })
}

pub fn connect(user: &str, slot: &str) -> AppResult<i32> {
    use std::os::windows::process::CommandExt;
    let dest = installed(slot)?;
    let code = ensure_ssh(user, slot);
    if code != 1 || pipe_live() {
        return Ok(code);
    }
    // VS Code can start more than one OpenSSH process for a single click.
    let _guard = lock_destination(&dest, "northlake-connect.lock")?;
    let code = ensure_ssh(user, slot);
    if code != 1 || pipe_live() {
        return Ok(code);
    }
    let mut child = Command::new(std::env::current_exe().map_err(|_| invalid())?)
        .args(["--ssh-window", user, slot])
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .creation_flags(0x08000000)
        .spawn()
        .map_err(|_| invalid())?;
    let start = std::time::Instant::now();
    while start.elapsed().as_secs() < 150 {
        if child.try_wait().map_err(|_| invalid())?.is_some() {
            return Ok(1);
        }
        if ensure_ssh(user, slot) == 0 {
            return Ok(0);
        }
        std::thread::sleep(std::time::Duration::from_millis(250));
    }
    let _ = child.kill();
    Ok(1)
}

pub fn open_window(user: &str, slot: &str) -> AppResult<()> {
    let _guard = crate::CARD_WRITE.try_lock().map_err(|_| invalid())?;
    installed(slot)?;
    let card = list_yubikey_certificates()?;
    let key = card
        .iter()
        .find(|c| c.slot == slot)
        .and_then(|c| c.ssh_public_key.clone())
        .ok_or_else(|| AppError::Certificate(format!(
            "SSH needs an enrolled key and client certificate in slot {slot}. Connect the intended YubiKey and check Inventory."
        )))?;
    enroll(key, true, slot, Some(user))?;
    Ok(())
}

pub fn ensure_ssh(user: &str, slot: &str) -> i32 {
    if user.is_empty()
        || user.len() > 63
        || user == "root"
        || !user
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || c == b'-' || c == b'_')
    {
        return 2;
    }
    if let (Ok(dest), Ok(cfg), Ok(current)) = (installed(slot), settings(), now()) {
        if pipe_live() && fresh_for(&dest, &cfg.ca, user, current) {
            if let Ok(line) = std::fs::read_to_string(dest) {
                if crate::ssh_probe::agent_lists(&line, std::time::Duration::from_secs(2))
                    .unwrap_or(false)
                {
                    return 0;
                }
            }
        }
    }
    1
}

pub fn report_unlock_error(error: AppError) {
    if matches!(error, AppError::Cancelled) {
        return;
    }
    #[link(name = "user32")]
    extern "system" {
        fn MessageBoxW(
            owner: *mut std::ffi::c_void,
            text: *const u16,
            title: *const u16,
            style: u32,
        ) -> i32;
    }
    let text: Vec<u16> = error.to_string().encode_utf16().chain([0]).collect();
    let title: Vec<u16> = "OpenBao — SSH unlock".encode_utf16().chain([0]).collect();
    // Both NUL-terminated buffers live for the duration of the synchronous dialog.
    unsafe {
        MessageBoxW(
            std::ptr::null_mut(),
            text.as_ptr(),
            title.as_ptr(),
            0x0005_0030,
        )
    };
}

#[tauri::command]
pub async fn ssh_certificate(key: String, issue: bool, slot: Option<String>) -> AppResult<Status> {
    let _guard = crate::CARD_WRITE.try_lock().map_err(|_| {
        AppError::Certificate("Card busy. Retry after the current operation.".into())
    })?;
    tokio::task::spawn_blocking(move || enroll(key, issue, slot.as_deref().unwrap_or("9a"), None))
        .await
        .map_err(|_| AppError::Internal)?
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn separate_slot_files_and_reject_unapproved_slots() {
        for slot in ["9a", "9d"] {
            let path = installed(slot).unwrap();
            assert!(path.ends_with(format!("northlake-{slot}-cert.pub")));
            assert!(public_path(&path).ends_with(format!("northlake-{slot}.pub")));
        }
        for slot in ["9c", "9e", "../9a", ""] {
            assert!(installed(slot).is_err());
        }
    }

    #[test]
    fn verify_go_issuer_fixture() {
        check_go_issuer_fixture(include_str!("../../ssh-issuer/public-test-vector.json"));
        check_go_issuer_fixture(include_str!(
            "../../ssh-issuer/public-forwarding-test-vector.json"
        ));
    }

    fn check_go_issuer_fixture(fixture: &str) {
        let [line, key, ca]: [String; 3] = serde_json::from_str(fixture).unwrap();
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
        assert!(fresh_for(&path, &ca, "pilot", end - 300));
        assert!(fresh_for(&path, &ca, "pilot", end - 1));
        assert!(!fresh_for(&path, &ca, "pilot", end + 1));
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
}
