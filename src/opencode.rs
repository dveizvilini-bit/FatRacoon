use base64::Engine as _;
use serde_json::Value;
use std::fs;
use std::io::{Read, Write};
use std::net::{TcpStream, ToSocketAddrs};
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::time::Duration;

pub struct Launch {
    pub pair_url: String,
    pub base_url: String,
}

/// Locate the OpenCode background server and mint a fresh pairing link.
/// The callback receives short human-readable status updates for the splash screen.
pub fn connect(status: &dyn Fn(&str)) -> Result<Launch, String> {
    status("Ищем OpenCode…");
    let cli = find_cli().ok_or_else(|| {
        "Не найден opencode-cli.exe.\n\nУстановите OpenCode или задайте переменную FATRACOON_OPENCODE_CLI (старое имя YAGODKA_OPENCODE_CLI тоже работает) с путём к CLI."
            .to_string()
    })?;
    crate::store::log(&format!("using opencode cli: {}", cli.display()));

    status("Запускаем фоновый сервер…");
    let base = service_base(&cli)?;

    status("Получаем доступ…");
    let password = run_cli(&cli, &["service", "get", "password"])
        .unwrap_or_default()
        .trim()
        .to_string();
    let password = if password.is_empty() {
        None
    } else {
        Some(password)
    };

    status("Проверяем соединение…");
    wait_for_server(&base, password.as_deref())?;

    status("Создаём защищённый сеанс…");
    let (code, body) = http_request(&base, "POST", "/api/pair", password.as_deref(), None)?;
    if code != 200 {
        return Err(format!(
            "OpenCode ответил HTTP {code} при создании сеанса. {}",
            summarize(&body)
        ));
    }
    let value: Value = serde_json::from_str(&body)
        .map_err(|_| format!("Неожиданный ответ OpenCode: {}", summarize(&body)))?;
    let pairing = value
        .get("code")
        .and_then(Value::as_str)
        .ok_or_else(|| "OpenCode не вернул код подключения".to_string())?;

    status("Открываем интерфейс…");
    Ok(Launch {
        pair_url: format!(
            "{}/auth/connect/{}",
            base.trim_end_matches('/'),
            pairing
        ),
        base_url: base.trim_end_matches('/').to_string(),
    })
}

fn wait_for_server(base: &str, password: Option<&str>) -> Result<(), String> {
    let mut last = String::from("нет ответа");
    for _ in 0..40 {
        match http_request(base, "GET", "/api/info", password, None) {
            Ok((200, _)) => return Ok(()),
            Ok((code, _)) => last = format!("HTTP {code}"),
            Err(error) => last = error,
        }
        std::thread::sleep(Duration::from_millis(300));
    }
    Err(format!(
        "OpenCode не отвечает по адресу {base}.\n\n{last}\n\nПопробуйте запустить OpenCode и повторить."
    ))
}

fn service_base(cli: &Path) -> Result<String, String> {
    if let Ok(output) = run_cli(cli, &["service", "status"]) {
        if let Some(url) = extract_url(&output) {
            return Ok(url);
        }
    }

    // Service may simply not be running yet. `service start` is idempotent.
    let _ = run_cli(cli, &["service", "start"]);
    for _ in 0..40 {
        if let Ok(output) = run_cli(cli, &["service", "status"]) {
            if let Some(url) = extract_url(&output) {
                return Ok(url);
            }
        }
        std::thread::sleep(Duration::from_millis(300));
    }

    Err("Фоновый сервер OpenCode не запущен и не удалось его запустить.\n\nЗапустите OpenCode или выполните `opencode service start` в терминале."
        .to_string())
}

fn run_cli(cli: &Path, args: &[&str]) -> Result<String, String> {
    let mut command = Command::new(cli);
    command
        .args(args)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        command.creation_flags(CREATE_NO_WINDOW);
    }

    let output = command
        .output()
        .map_err(|error| format!("Не удалось запустить {}: {error}", cli.display()))?;
    let stdout = String::from_utf8_lossy(&output.stdout).to_string();
    let stderr = String::from_utf8_lossy(&output.stderr).to_string();

    if !output.status.success() && stdout.trim().is_empty() {
        let message = strip_ansi(&stderr).trim().to_string();
        if message.is_empty() {
            return Err(format!(
                "{} {:?} завершился с кодом {:?}",
                cli.display(),
                args,
                output.status.code()
            ));
        }
        return Err(message);
    }
    Ok(stdout)
}

fn find_cli() -> Option<PathBuf> {
    if let Some(path) = std::env::var_os("FATRACOON_OPENCODE_CLI")
        .or_else(|| std::env::var_os("YAGODKA_OPENCODE_CLI"))
    {
        let candidate = PathBuf::from(path);
        if candidate.is_file() {
            return Some(candidate);
        }
    }

    let mut candidates: Vec<PathBuf> = Vec::new();

    if let Some(local) = std::env::var_os("LOCALAPPDATA") {
        let local = PathBuf::from(local);
        candidates.push(
            local
                .join("Programs")
                .join("ai.opencode.desktop")
                .join("resources")
                .join("opencode-cli.exe"),
        );
        candidates.push(local.join("Programs").join("OpenCode").join("opencode-cli.exe"));
        candidates.push(local.join("OpenCode").join("opencode-cli.exe"));
    }

    if let Some(roaming) = std::env::var_os("APPDATA") {
        let base = PathBuf::from(roaming)
            .join("ai.opencode.desktop")
            .join("cli");
        if let Ok(entries) = fs::read_dir(base) {
            let mut versioned: Vec<(std::time::SystemTime, PathBuf)> = entries
                .flatten()
                .filter_map(|entry| {
                    let path = entry.path().join("opencode-cli.exe");
                    let modified = entry.metadata().and_then(|m| m.modified()).ok()?;
                    path.is_file().then_some((modified, path))
                })
                .collect();
            versioned.sort_by(|a, b| b.0.cmp(&a.0));
            candidates.extend(versioned.into_iter().map(|(_, path)| path));
        }
    }

    if let Some(home) = std::env::var_os("USERPROFILE") {
        let home = PathBuf::from(home);
        candidates.push(home.join(".opencode").join("bin").join("opencode-cli.exe"));
        candidates.push(home.join(".opencode").join("bin").join("opencode.exe"));
    }

    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            candidates.push(dir.join("opencode-cli.exe"));
            candidates.push(dir.join("opencode.exe"));
        }
    }

    if let Some(path) = std::env::var_os("PATH") {
        for dir in std::env::split_paths(&path) {
            candidates.push(dir.join("opencode-cli.exe"));
            candidates.push(dir.join("opencode.exe"));
        }
    }

    candidates.into_iter().find(|path| path.is_file())
}

fn extract_url(output: &str) -> Option<String> {
    let clean = strip_ansi(output);
    clean
        .split_whitespace()
        .find(|word| word.starts_with("http://") || word.starts_with("https://"))
        .map(|word| {
            word.trim_end_matches(|c: char| {
                matches!(c, ',' | '.' | ')' | ']' | '}' | '"' | '\'' | ';')
            })
            .to_string()
        })
        .filter(|word| word.len() > 8)
}

fn strip_ansi(input: &str) -> String {
    let mut output = String::with_capacity(input.len());
    let mut chars = input.chars();
    while let Some(ch) = chars.next() {
        if ch != '\x1b' {
            output.push(ch);
            continue;
        }
        match chars.next() {
            Some('[') => {
                for next in chars.by_ref() {
                    if next.is_ascii_alphabetic() {
                        break;
                    }
                }
            }
            Some(']') => {
                for next in chars.by_ref() {
                    if next == '\x07' {
                        break;
                    }
                }
            }
            _ => {}
        }
    }
    output
}

fn summarize(body: &str) -> String {
    let text = strip_ansi(body).replace(['\r', '\n'], " ");
    let trimmed = text.trim();
    if trimmed.len() > 220 {
        format!("{}…", &trimmed[..220])
    } else if trimmed.is_empty() {
        "Пустой ответ.".to_string()
    } else {
        trimmed.to_string()
    }
}

fn http_request(
    base: &str,
    method: &str,
    path: &str,
    password: Option<&str>,
    body: Option<&str>,
) -> Result<(u16, String), String> {
    let secure = base.starts_with("https://");
    let authority = base
        .split_once("://")
        .map(|(_, rest)| rest)
        .unwrap_or(base)
        .split('/')
        .next()
        .unwrap_or(base);
    if authority.is_empty() {
        return Err(format!("Некорректный адрес сервера: {base}"));
    }
    let (host, port) = split_authority(authority, secure)?;

    let socket = (host.as_str(), port)
        .to_socket_addrs()
        .map_err(|error| format!("Не удалось разобрать адрес {authority}: {error}"))?
        .next()
        .ok_or_else(|| format!("Не удалось разобрать адрес {authority}"))?;

    let mut stream = TcpStream::connect_timeout(&socket, Duration::from_secs(6))
        .map_err(|error| format!("Не удалось подключиться к {authority}: {error}"))?;
    let _ = stream.set_read_timeout(Some(Duration::from_secs(12)));
    let _ = stream.set_write_timeout(Some(Duration::from_secs(12)));

    let auth = password
        .filter(|value| !value.is_empty())
        .map(|value| {
            base64::engine::general_purpose::STANDARD.encode(format!("opencode:{value}"))
        })
        .map(|value| format!("Authorization: Basic {value}\r\n"))
        .unwrap_or_default();
    let payload = body.unwrap_or("");
    let host_header = if host.contains(':') {
        format!("[{host}]:{port}")
    } else {
        format!("{host}:{port}")
    };
    let request = format!(
        "{method} {path} HTTP/1.1\r\nHost: {host_header}\r\n{auth}Accept: application/json\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\nUser-Agent: FatRacoon/0.1\r\n\r\n{payload}",
        payload.len()
    );

    stream
        .write_all(request.as_bytes())
        .map_err(|error| format!("Не удалось отправить запрос: {error}"))?;

    let mut raw = Vec::new();
    let mut buffer = [0u8; 16 * 1024];
    loop {
        match stream.read(&mut buffer) {
            Ok(0) => break,
            Ok(read) => raw.extend_from_slice(&buffer[..read]),
            Err(error)
                if error.kind() == std::io::ErrorKind::WouldBlock
                    || error.kind() == std::io::ErrorKind::TimedOut =>
            {
                break;
            }
            Err(error) => return Err(format!("Ошибка чтения ответа: {error}")),
        }
    }

    let header_end = raw
        .windows(4)
        .position(|window| window == b"\r\n\r\n")
        .ok_or_else(|| "Сервер вернул некорректный ответ".to_string())?;
    let head = String::from_utf8_lossy(&raw[..header_end]).to_string();
    let mut body_bytes = raw[header_end + 4..].to_vec();
    let status = head
        .lines()
        .next()
        .and_then(|line| line.split_whitespace().nth(1))
        .and_then(|value| value.parse::<u16>().ok())
        .unwrap_or(0);
    if head.to_ascii_lowercase().contains("transfer-encoding: chunked") {
        body_bytes = decode_chunked(&body_bytes);
    }
    Ok((status, String::from_utf8_lossy(&body_bytes).to_string()))
}

fn split_authority(authority: &str, secure: bool) -> Result<(String, u16), String> {
    if let Some(rest) = authority.strip_prefix('[') {
        // IPv6: [::1]:port
        let (host, tail) = rest
            .split_once(']')
            .ok_or_else(|| format!("Некорректный адрес: {authority}"))?;
        let port = tail
            .strip_prefix(':')
            .and_then(|value| value.parse::<u16>().ok())
            .unwrap_or(if secure { 443 } else { 80 });
        return Ok((host.to_string(), port));
    }
    match authority.rsplit_once(':') {
        Some((host, port)) if port.chars().all(|c| c.is_ascii_digit()) => {
            let port = port
                .parse::<u16>()
                .map_err(|_| format!("Некорректный порт: {authority}"))?;
            Ok((host.to_string(), port))
        }
        _ => Ok((
            authority.to_string(),
            if secure { 443 } else { 80 },
        )),
    }
}

fn decode_chunked(data: &[u8]) -> Vec<u8> {
    let mut output = Vec::new();
    let mut rest = data;
    loop {
        let Some(line_end) = rest.windows(2).position(|window| window == b"\r\n") else {
            break;
        };
        let size_text = String::from_utf8_lossy(&rest[..line_end]);
        let size_text = size_text.split(';').next().unwrap_or("").trim();
        let Ok(size) = usize::from_str_radix(size_text, 16) else {
            break;
        };
        if size == 0 {
            break;
        }
        let start = line_end + 2;
        let end = (start + size).min(rest.len());
        output.extend_from_slice(&rest[start..end]);
        if end + 2 >= rest.len() {
            break;
        }
        rest = &rest[end + 2..];
    }
    output
}
