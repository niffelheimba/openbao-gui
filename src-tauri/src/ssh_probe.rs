use crate::error::{AppError, AppResult};
use serde::Serialize;
use std::path::Path;
use std::process::{Command, Stdio};
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};

static RUNNING: AtomicBool = AtomicBool::new(false);
struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        RUNNING.store(false, Ordering::Release);
    }
}

#[derive(Serialize, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Probe {
    host: String,
    authenticated: bool,
    detail: &'static str,
}

fn invalid(message: &str) -> AppError {
    AppError::Certificate(message.into())
}
fn valid_name(value: &str, max: usize) -> bool {
    !value.is_empty()
        && value.len() <= max
        && value.as_bytes()[0].is_ascii_alphanumeric()
        && value
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'.' | b'-' | b'_'))
        && !value.contains("..")
}
fn validate(user: &str, hosts: &[String]) -> AppResult<()> {
    if hosts.len() != 2
        || hosts[0].eq_ignore_ascii_case(&hosts[1])
        || !valid_name(user, 64)
        || hosts
            .iter()
            .any(|h| !valid_name(h, 253) || h.ends_with('.'))
    {
        return Err(invalid("Enter a username and two different DNS names or IPv4 addresses without ports, options or aliases."));
    }
    Ok(())
}

fn listed(keys: &[u8], expected: &str) -> bool {
    String::from_utf8_lossy(keys).lines().any(|line| {
        line.split_whitespace()
            .take(2)
            .eq(expected.split_whitespace().take(2))
    })
}

pub(crate) fn agent_lists(expected: &str, timeout: Duration) -> AppResult<bool> {
    let executable =
        std::path::PathBuf::from(std::env::var_os("SystemRoot").ok_or(AppError::Internal)?)
            .join("System32")
            .join("OpenSSH")
            .join("ssh-add.exe");
    let output = tempfile::NamedTempFile::new().map_err(|_| AppError::Internal)?;
    let mut child = client(&executable)
        .env("SSH_AUTH_SOCK", r"\\.\pipe\northlake-piv-ssh-v1")
        .arg("-L")
        .stdout(output.reopen().map_err(|_| AppError::Internal)?)
        .spawn()
        .map_err(|_| invalid("Windows OpenSSH ssh-add.exe unavailable."))?;
    let start = Instant::now();
    loop {
        match child.try_wait() {
            Ok(Some(status)) if status.success() => {
                let bytes = std::fs::read(output.path()).map_err(|_| AppError::Internal)?;
                return Ok(listed(&bytes, expected));
            }
            Ok(Some(_)) => return Ok(false),
            Ok(None) if start.elapsed() < timeout => std::thread::sleep(Duration::from_millis(80)),
            _ => {
                let _ = child.kill();
                let _ = child.wait();
                return Err(invalid("SSH agent did not respond."));
            }
        }
    }
}

fn classify(log: &str) -> Option<(bool, &'static str)> {
    for line in log.lines() {
        if line.starts_with("Authenticated to ") && line.ends_with(" using \"publickey\".") {
            return Some((true, "Public-key login succeeded."));
        }
        if line.contains("Host key verification failed")
            || line.contains("REMOTE HOST IDENTIFICATION HAS CHANGED")
        {
            return Some((
                false,
                "Host key unknown or changed. Verify it independently before retrying.",
            ));
        }
        if line.contains("agent refused operation") || line.contains("signing failed") {
            return Some((
                false,
                "Agent declined signing. Check the card and PIN prompt.",
            ));
        }
        if line.contains("Permission denied") {
            return Some((
                false,
                "Public key rejected. Check the account and Kanidm key distribution.",
            ));
        }
        if line.contains("Could not resolve hostname") || line.contains("connect to host ") {
            return Some((false, "Check DNS, network and TCP port 22."));
        }
    }
    None
}

fn client(path: &Path) -> Command {
    use std::os::windows::process::CommandExt;
    let mut cmd = Command::new(path);
    cmd.creation_flags(0x08000000)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null());
    for name in [
        "SSH_AUTH_SOCK",
        "SSH_ASKPASS",
        "SSH_ASKPASS_REQUIRE",
        "DISPLAY",
    ] {
        cmd.env_remove(name);
    }
    cmd
}

fn options(certificate: bool) -> Vec<&'static str> {
    vec![
        "-F",
        "none",
        "-v",
        "-N",
        "-T",
        "-oBatchMode=yes",
        if certificate {
            "-oIdentityAgent=//./pipe/northlake-piv-ssh-v1"
        } else {
            "-oIdentityAgent=none"
        },
        "-oIdentitiesOnly=yes",
        "-oPreferredAuthentications=publickey",
        "-oPasswordAuthentication=no",
        "-oKbdInteractiveAuthentication=no",
        "-oStrictHostKeyChecking=yes",
        "-oUpdateHostKeys=no",
        "-oForwardAgent=no",
        "-oClearAllForwardings=yes",
        "-oControlMaster=no",
        "-oConnectTimeout=10",
        "-oConnectionAttempts=1",
        if certificate {
            "-oPubkeyAcceptedAlgorithms=ecdsa-sha2-nistp256-cert-v01@openssh.com,rsa-sha2-512-cert-v01@openssh.com,rsa-sha2-256-cert-v01@openssh.com"
        } else {
            "-oPubkeyAcceptedAlgorithms=ecdsa-sha2-nistp256,rsa-sha2-512,rsa-sha2-256"
        },
    ]
}

fn probe(
    ssh: &Path,
    public: &Path,
    log: &Path,
    user: &str,
    host: &str,
    certificate: bool,
) -> AppResult<Probe> {
    let mut child = client(ssh)
        .args(options(certificate))
        .arg("-i")
        .arg(public)
        .arg("-E")
        .arg(log)
        .args(["-l", user, host])
        .spawn()
        .map_err(|_| invalid("Windows OpenSSH could not start."))?;
    let started = Instant::now();
    let result = loop {
        let done = child.try_wait();
        let data = std::fs::read_to_string(log).unwrap_or_default();
        if let Some(result) = classify(&data) {
            break result;
        }
        if !matches!(done, Ok(None)) {
            break (
                false,
                "Login unconfirmed. Check OpenSSH compatibility and agent access.",
            );
        }
        if started.elapsed() > Duration::from_secs(45) {
            break (
                false,
                "Timed out. Cancel any outstanding agent prompt before retrying.",
            );
        }
        std::thread::sleep(Duration::from_millis(100));
    };
    let _ = child.kill();
    let _ = child.wait();
    Ok(Probe {
        host: host.to_owned(),
        authenticated: result.0,
        detail: result.1,
    })
}

fn run(user: String, hosts: Vec<String>, key: String, certificate: bool) -> AppResult<Vec<Probe>> {
    validate(&user, &hosts)?;
    if RUNNING.swap(true, Ordering::AcqRel) {
        return Err(invalid("An SSH test is already running."));
    }
    let _guard = Guard;
    let inventory = crate::certificates::list_yubikey_certificates()?;
    let value = inventory.iter().find(|s| {
        matches!(s.slot.as_str(), "9a" | "9d") && s.ssh_public_key.as_deref() == Some(key.as_str())
    });
    let slot = value
        .ok_or_else(|| invalid("Refresh the selected SSH key."))?
        .slot
        .as_str();
    let value = value
        .and_then(|s| s.ssh_public_key.as_deref())
        .filter(|v| *v == key)
        .ok_or_else(|| invalid("Card changed. Refresh the YubiKey and verify its fingerprint."))?;
    let base = std::path::PathBuf::from(std::env::var_os("SystemRoot").ok_or(AppError::Internal)?)
        .join("System32")
        .join("OpenSSH");
    let directory = tempfile::tempdir().map_err(|_| AppError::Internal)?;
    let path = directory.path();
    let public = path.join(if certificate {
        "card-cert.pub"
    } else {
        "card.pub"
    });
    let selected = if certificate {
        let line = std::fs::read_to_string(crate::ssh_certificate::installed(slot)?)
            .map_err(|_| invalid("Request your SSH certificate first."))?;
        let (principal, _) = crate::ssh_certificate::checked(&line, value)?;
        if principal != user {
            return Err(invalid("Use the login name from your SSH certificate."));
        }
        line
    } else {
        value.to_owned()
    };
    std::fs::write(&public, format!("{}\n", selected.trim())).map_err(|_| AppError::Internal)?;
    if !agent_lists(&selected, Duration::from_secs(15))? {
        if certificate {
            return Err(invalid("Agent must advertise the signed SSH identity. Unlock SSH with your YubiKey in this client."));
        }
        return Err(invalid(
            "Only signed PIV certificates are advertised. Unlock SSH before running the test.",
        ));
    }
    let mut results = vec![];
    for (n, host) in hosts.iter().enumerate() {
        let result = probe(
            &base.join("ssh.exe"),
            &public,
            &path.join(format!("host-{n}.log")),
            &user,
            host,
            certificate,
        )?;
        let ok = result.authenticated;
        results.push(result);
        if !ok {
            break;
        }
    }
    Ok(results)
}

#[tauri::command]
pub async fn test_ssh_access(
    user: String,
    hosts: Vec<String>,
    key: String,
    certificate: Option<bool>,
) -> AppResult<Vec<Probe>> {
    tokio::task::spawn_blocking(move || run(user, hosts, key, certificate.unwrap_or(false)))
        .await
        .map_err(|_| AppError::Internal)?
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn fixed_destinations() {
        assert!(validate("alice-admin", &["host-a.lab".into(), "10.0.0.2".into()]).is_ok());
        for bad in [
            "-oProxyCommand=evil",
            "alice@host",
            "host:2222",
            "a b",
            "a\n",
            "HOST-A",
            "x/y",
        ] {
            assert!(validate("alice", &["host-a".into(), bad.into()]).is_err());
        }
        assert!(validate("-i", &["one".into(), "two".into()]).is_err());
    }
    #[test]
    fn select_only_matching_key() {
        assert!(listed(
            b"other abc\necdsa-sha2-nistp256 abc card",
            "ecdsa-sha2-nistp256 abc"
        ));
        assert!(!listed(
            b"other abc ecdsa-sha2-nistp256 abc",
            "ecdsa-sha2-nistp256 abc"
        ));
        assert!(!listed(
            b"ecdsa-sha2-nistp256 abcd",
            "ecdsa-sha2-nistp256 abc"
        ));
        for flag in [
            "-F",
            "none",
            "-N",
            "-T",
            "-oBatchMode=yes",
            "-oStrictHostKeyChecking=yes",
            "-oIdentitiesOnly=yes",
            "-oPreferredAuthentications=publickey",
        ] {
            assert!(options(false).contains(&flag));
            assert!(options(true).contains(&flag));
        }
    }
    #[test]
    fn outcomes() {
        assert!(
            classify("Authenticated to a ([::1]:22) using \"publickey\".")
                .unwrap()
                .0
        );
        assert!(classify("Authenticated to a using \"password\".").is_none());
        for msg in [
            "Host key verification failed.",
            "signing failed",
            "Permission denied",
            "Could not resolve hostname",
        ] {
            assert!(!classify(msg).unwrap().0);
        }
    }
}
