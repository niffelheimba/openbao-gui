#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    #[cfg(windows)]
    if std::env::args_os().nth(1).as_deref() == Some(std::ffi::OsStr::new("--ensure-ssh")) {
        let mut args = std::env::args().skip(2);
        let code = match (args.next(), args.next()) {
            // Upgrade existing managed 9a configurations in place.
            (Some(user), None) => openbao_certificate_client::connect(&user, "9a").unwrap_or(1),
            _ => 2,
        };
        std::process::exit(code);
    }
    #[cfg(windows)]
    if let Some(mode @ ("--connect-ssh" | "--check-ssh")) = std::env::args().nth(1).as_deref() {
        let args: Vec<_> = std::env::args().skip(2).collect();
        let code = match args.as_slice() {
            [user, slot] if mode == "--connect-ssh" => {
                openbao_certificate_client::connect(user, slot).unwrap_or(1)
            }
            [user, slot] => openbao_certificate_client::ensure_ssh(user, slot),
            _ => 2,
        };
        std::process::exit(code);
    }
    openbao_certificate_client::run();
}
