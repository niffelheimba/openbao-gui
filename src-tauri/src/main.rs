#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    #[cfg(windows)]
    if std::env::args_os().nth(1).as_deref() == Some(std::ffi::OsStr::new("--ensure-ssh")) {
        let mut args = std::env::args().skip(2);
        let code = match (args.next(), args.next()) {
            (Some(user), None) => openbao_certificate_client::ensure_ssh(&user, "9a"),
            _ => 2,
        };
        std::process::exit(code);
    }
    #[cfg(windows)]
    if std::env::args().nth(1).as_deref() == Some("--connect-ssh") {
        let args: Vec<_> = std::env::args().skip(2).collect();
        let code = match args.as_slice() {
            [user, slot] => openbao_certificate_client::connect(user, slot).unwrap_or(1),
            _ => 2,
        };
        std::process::exit(code);
    }
    openbao_certificate_client::run();
}
