use base64::Engine as _;
use serde_json::{json, Value};
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::Mutex;

pub struct Store {
    settings_path: PathBuf,
    wallpaper_path: PathBuf,
    wallpaper_video_path: PathBuf,
    intro_video_path: PathBuf,
    sound_success_path: PathBuf,
    sound_error_path: PathBuf,
    sound_notify_path: PathBuf,
    settings: Mutex<Value>,
}

pub struct SkillImport {
    pub id: String,
    pub name: String,
    pub path: String,
    pub updated: bool,
}

impl Store {
    pub fn load() -> Self {
        let dir = data_dir();
        let _ = fs::create_dir_all(&dir);
        let settings_path = dir.join("settings.json");
        let wallpaper_path = dir.join("wallpaper.img");
        let wallpaper_video_path = dir.join("wallpaper-video.bin");
        let intro_video_path = dir.join("intro-video.bin");
        let sound_success_path = dir.join("sound-success.bin");
        let sound_error_path = dir.join("sound-error.bin");
        let sound_notify_path = dir.join("sound-notify.bin");

        let settings = fs::read_to_string(&settings_path)
            .ok()
            .and_then(|text| serde_json::from_str::<Value>(&text).ok())
            .filter(Value::is_object)
            .unwrap_or_else(|| json!({}));

        Self {
            settings_path,
            wallpaper_path,
            wallpaper_video_path,
            intro_video_path,
            sound_success_path,
            sound_error_path,
            sound_notify_path,
            settings: Mutex::new(settings),
        }
    }

    pub fn settings(&self) -> Value {
        self.settings
            .lock()
            .map(|value| value.clone())
            .unwrap_or_else(|poisoned| poisoned.into_inner().clone())
    }

    pub fn window_state(&self) -> (f64, f64, bool) {
        let value = self.settings();
        let window = value.get("window");
        let width = window
            .and_then(|w| w.get("width"))
            .and_then(Value::as_f64)
            .unwrap_or(1320.0)
            .clamp(900.0, 3840.0);
        let height = window
            .and_then(|w| w.get("height"))
            .and_then(Value::as_f64)
            .unwrap_or(860.0)
            .clamp(600.0, 2160.0);
        let maximized = window
            .and_then(|w| w.get("maximized"))
            .and_then(Value::as_bool)
            .unwrap_or(false);
        (width, height, maximized)
    }

    pub fn save_settings(&self, mut incoming: Value) {
        if !incoming.is_object() {
            return;
        }
        let mut guard = self
            .settings
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner());
        // Window geometry is owned by Rust, keep whatever it last observed.
        if let Some(window) = guard.get("window").cloned() {
            incoming["window"] = window;
        }
        *guard = incoming;
        self.write(&guard);
    }

    pub fn save_window(&self, value: Value) {
        let mut guard = self
            .settings
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner());
        guard["window"] = value;
        self.write(&guard);
    }

    fn write(&self, value: &Value) {
        let text = serde_json::to_string_pretty(value).unwrap_or_default();
        let tmp = self.settings_path.with_extension("json.tmp");
        if fs::write(&tmp, text).is_ok() {
            let _ = fs::rename(&tmp, &self.settings_path);
        }
    }

    pub fn wallpaper_image(&self) -> Option<(Vec<u8>, &'static str)> {
        let bytes = fs::read(&self.wallpaper_path).ok()?;
        if bytes.is_empty() {
            return None;
        }
        let mime = if bytes.starts_with(&[0x89, b'P', b'N', b'G']) {
            "image/png"
        } else if bytes.starts_with(&[0xFF, 0xD8]) {
            "image/jpeg"
        } else if bytes.len() > 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WEBP" {
            "image/webp"
        } else {
            "image/jpeg"
        };
        Some((bytes, mime))
    }

    pub fn wallpaper_video(&self) -> Option<(Vec<u8>, &'static str)> {
        read_video(&self.wallpaper_video_path)
    }

    pub fn intro_video(&self) -> Option<(Vec<u8>, &'static str)> {
        read_video(&self.intro_video_path)
    }

    /// Cache-busted URLs served by the shell's custom protocol. Avoids
    /// embedding images and videos as base64 in every injected script.
    pub fn wallpaper_url(&self) -> Option<String> {
        media_url(&self.wallpaper_path, "wallpaper")
    }

    pub fn wallpaper_video_url(&self) -> Option<String> {
        media_url(&self.wallpaper_video_path, "wallpaper-video")
    }

    pub fn intro_video_url(&self) -> Option<String> {
        media_url(&self.intro_video_path, "intro-video")
    }

    /// Custom event sounds, keyed by toast kind. Each value is either null or
    /// `{ url, mime, size }` so the appearance panel can show real metadata.
    pub fn sounds(&self) -> Value {
        json!({
            "success": self.sound_meta("success"),
            "error": self.sound_meta("error"),
            "notify": self.sound_meta("notify")
        })
    }

    pub fn sound(&self, event: &str) -> Option<(Vec<u8>, &'static str)> {
        read_audio(self.sound_path(event)?)
    }

    pub fn sound_url(&self, event: &str) -> Option<String> {
        media_url(self.sound_path(event)?, &format!("sound/{event}"))
    }

    pub fn save_sound(&self, event: &str, data_url: &str) -> Result<(), String> {
        let path = self
            .sound_path(event)
            .ok_or_else(|| "Неизвестный звук события".to_string())?;
        save_media(data_url, path, "data:audio/", 8 * 1024 * 1024, "звука")
    }

    pub fn clear_sound(&self, event: &str) {
        if let Some(path) = self.sound_path(event) {
            let _ = fs::remove_file(path);
        }
    }

    /// Installs a markdown skill into the OpenCode config skills directory.
    /// The OpenCode watcher rescans that directory, so the skill becomes
    /// available to the running session without a restart.
    pub fn import_skill(&self, filename: &str, content: &str) -> Result<SkillImport, String> {
        let text = content.trim_start_matches('\u{feff}');
        if text.trim().is_empty() {
            return Err("Файл скилла пустой".to_string());
        }
        if text.len() > 512 * 1024 {
            return Err("Файл скилла слишком большой (максимум 512 КБ)".to_string());
        }
        if text.contains('\0') {
            return Err("Файл скилла содержит недопустимые символы".to_string());
        }

        let (frontmatter, body) = split_frontmatter(text);
        if body.trim().is_empty() {
            return Err("В файле скилла нет инструкций".to_string());
        }
        let fallback_name = filename_stem(filename).unwrap_or_else(|| "Новый скилл".to_string());
        let name = frontmatter
            .as_deref()
            .and_then(|yaml| yaml_scalar(yaml, "name"))
            .unwrap_or(fallback_name);
        let description = frontmatter
            .as_deref()
            .and_then(|yaml| yaml_scalar(yaml, "description"))
            .unwrap_or_else(|| first_paragraph(&body));

        let name = clamp_clean(&name, 80, "Новый скилл");
        let description = clamp_clean(&description, 400, "Скилл, установленный через FatRacoon");
        let id = slugify(&name);
        let yaml = match frontmatter {
            Some(yaml) => ensure_yaml_fields(&yaml, &name, &description),
            None => format!(
                "name: {}\ndescription: {}\n",
                yaml_quote(&name),
                yaml_quote(&description)
            ),
        };
        let final_content = format!(
            "---\n{}\n---\n\n{}\n",
            yaml.trim_end(),
            body.trim_start_matches('\n').trim_end()
        );

        let root = skills_root();
        let directory = root.join(&id);
        let path = directory.join("SKILL.md");
        let updated = path.exists();
        fs::create_dir_all(&directory)
            .map_err(|error| format!("Не удалось создать папку скилла: {error}"))?;
        let tmp = directory.join("SKILL.md.tmp");
        fs::write(&tmp, final_content)
            .map_err(|error| format!("Не удалось записать скилл: {error}"))?;
        fs::rename(&tmp, &path).map_err(|error| {
            let _ = fs::remove_file(&tmp);
            format!("Не удалось сохранить скилл: {error}")
        })?;

        Ok(SkillImport {
            id,
            name,
            path: path.to_string_lossy().into_owned(),
            updated,
        })
    }

    fn sound_path(&self, event: &str) -> Option<&PathBuf> {
        match event {
            "success" => Some(&self.sound_success_path),
            "error" => Some(&self.sound_error_path),
            "notify" => Some(&self.sound_notify_path),
            _ => None,
        }
    }

    fn sound_meta(&self, event: &str) -> Value {
        match self.sound(event) {
            Some((bytes, mime)) => json!({
                "url": self.sound_url(event),
                "mime": mime,
                "size": bytes.len()
            }),
            None => Value::Null,
        }
    }

    pub fn save_wallpaper(&self, data_url: &str) -> Result<(), String> {
        save_media(
            data_url,
            &self.wallpaper_path,
            "data:image/",
            24 * 1024 * 1024,
            "обоев",
        )
    }

    pub fn save_wallpaper_video(&self, data_url: &str) -> Result<(), String> {
        save_media(
            data_url,
            &self.wallpaper_video_path,
            "data:video/",
            40 * 1024 * 1024,
            "видео-обоев",
        )
    }

    pub fn save_intro_video(&self, data_url: &str) -> Result<(), String> {
        save_media(
            data_url,
            &self.intro_video_path,
            "data:video/",
            32 * 1024 * 1024,
            "видео заставки",
        )
    }

    pub fn clear_wallpaper(&self) {
        let _ = fs::remove_file(&self.wallpaper_path);
    }

    pub fn clear_wallpaper_video(&self) {
        let _ = fs::remove_file(&self.wallpaper_video_path);
    }

    pub fn clear_intro_video(&self) {
        let _ = fs::remove_file(&self.intro_video_path);
    }
}

fn opencode_config_root() -> PathBuf {
    if let Some(dir) = env_value("OPENCODE_CONFIG_DIR") {
        return PathBuf::from(dir);
    }
    let base = env_value("XDG_CONFIG_HOME")
        .map(PathBuf::from)
        .or_else(|| env_value("USERPROFILE").map(PathBuf::from))
        .or_else(|| env_value("HOME").map(PathBuf::from))
        .unwrap_or_else(|| PathBuf::from("."));
    base.join(".config").join("opencode")
}

fn skills_root() -> PathBuf {
    opencode_config_root().join("skills")
}

fn agents_root() -> PathBuf {
    opencode_config_root().join("agents")
}

/// Install the two fixed Duo roles. They belong to the app, not to the user:
/// rewrite them when the bundled version changes so an old prompt never
/// survives an update.
pub fn ensure_duo_agents() -> Result<(), String> {
    const AGENTS: [(&str, &str); 2] = [
        (
            "fat-racoon-designer.md",
            include_str!("../agents/fat-racoon-designer.md"),
        ),
        (
            "fat-racoon-coder.md",
            include_str!("../agents/fat-racoon-coder.md"),
        ),
    ];
    let directory = agents_root();
    fs::create_dir_all(&directory)
        .map_err(|error| format!("Не удалось создать папку агентов: {error}"))?;
    for (name, content) in AGENTS {
        let path = directory.join(name);
        if fs::read_to_string(&path).ok().as_deref() == Some(content) {
            continue;
        }
        let tmp = directory.join(format!("{name}.tmp"));
        fs::write(&tmp, content)
            .map_err(|error| format!("Не удалось записать агента {name}: {error}"))?;
        fs::rename(&tmp, &path).map_err(|error| {
            let _ = fs::remove_file(&tmp);
            format!("Не удалось сохранить агента {name}: {error}")
        })?;
    }
    Ok(())
}

/// Install the skills that ship with FatRacoon. They are app-owned: rewrite
/// them when the bundled version changes so fixes reach existing installs.
pub fn ensure_builtin_skills() -> Result<(), String> {
    const FILES: [(&str, &str); 2] = [
        (
            "fat-racoon-exe-assets/SKILL.md",
            include_str!("../skills/fat-racoon-exe-assets/SKILL.md"),
        ),
        (
            "fat-racoon-exe-assets/extract.py",
            include_str!("../skills/fat-racoon-exe-assets/extract.py"),
        ),
    ];
    let root = skills_root();
    for (relative, content) in FILES {
        let path = root.join(relative);
        if fs::read_to_string(&path).ok().as_deref() == Some(content) {
            continue;
        }
        let directory = path
            .parent()
            .ok_or_else(|| format!("Некорректный путь скилла: {relative}"))?;
        fs::create_dir_all(directory)
            .map_err(|error| format!("Не удалось создать папку скилла: {error}"))?;
        let tmp = path.with_extension("tmp");
        fs::write(&tmp, content)
            .map_err(|error| format!("Не удалось записать скилл {relative}: {error}"))?;
        fs::rename(&tmp, &path).map_err(|error| {
            let _ = fs::remove_file(&tmp);
            format!("Не удалось сохранить скилл {relative}: {error}")
        })?;
    }
    Ok(())
}

fn env_value(name: &str) -> Option<String> {
    std::env::var_os(name)
        .filter(|value| !value.is_empty())
        .map(|value| value.to_string_lossy().into_owned())
}

fn split_frontmatter(content: &str) -> (Option<String>, String) {
    let mut lines = content.split('\n');
    let first = match lines.next() {
        Some(line) => line.trim_end_matches('\r'),
        None => return (None, content.to_string()),
    };
    if first.trim() != "---" {
        return (None, content.to_string());
    }
    let mut yaml = Vec::new();
    let mut body = Vec::new();
    let mut closed = false;
    for line in lines {
        let line = line.trim_end_matches('\r');
        if closed {
            body.push(line);
            continue;
        }
        if line.trim() == "---" {
            closed = true;
            continue;
        }
        yaml.push(line);
    }
    if !closed {
        return (None, content.to_string());
    }
    (Some(yaml.join("\n")), body.join("\n"))
}

fn yaml_scalar(yaml: &str, key: &str) -> Option<String> {
    let lines: Vec<&str> = yaml.lines().collect();
    for (index, line) in lines.iter().enumerate() {
        let trimmed = line.trim_start();
        if trimmed.len() != line.len() || trimmed.starts_with('#') {
            continue;
        }
        let Some(rest) = trimmed.strip_prefix(key) else {
            continue;
        };
        let Some(rest) = rest.strip_prefix(':') else {
            continue;
        };
        let raw = rest.trim();
        if raw.starts_with('>') || raw.starts_with('|') {
            let mut block = String::new();
            for next in lines.iter().skip(index + 1) {
                if next.trim().is_empty() {
                    continue;
                }
                if next.trim_start().len() == next.len() {
                    break;
                }
                if !block.is_empty() {
                    block.push(' ');
                }
                block.push_str(next.trim());
            }
            return clean_value(&block);
        }
        return clean_value(&unquote(raw));
    }
    None
}

fn unquote(value: &str) -> String {
    let value = value.trim();
    if value.len() >= 2 {
        let first = value.chars().next().unwrap_or_default();
        let last = value.chars().last().unwrap_or_default();
        if (first == '"' && last == '"') || (first == '\'' && last == '\'') {
            return value[1..value.len() - 1].to_string();
        }
    }
    value.to_string()
}

fn clean_value(value: &str) -> Option<String> {
    let cleaned = value.split_whitespace().collect::<Vec<_>>().join(" ");
    if cleaned.is_empty() || matches!(cleaned.as_str(), "~" | "null" | "Null" | "NULL") {
        None
    } else {
        Some(cleaned)
    }
}

fn clamp_clean(value: &str, limit: usize, fallback: &str) -> String {
    let mut cleaned = value.split_whitespace().collect::<Vec<_>>().join(" ");
    if cleaned.is_empty() {
        cleaned = fallback.to_string();
    }
    if cleaned.chars().count() > limit {
        cleaned = cleaned.chars().take(limit).collect();
    }
    cleaned
}

fn first_paragraph(body: &str) -> String {
    let mut paragraph = String::new();
    for line in body.lines() {
        let line = line.trim();
        if line.is_empty() {
            if !paragraph.is_empty() {
                break;
            }
            continue;
        }
        if line.starts_with('#') {
            continue;
        }
        if !paragraph.is_empty() {
            paragraph.push(' ');
        }
        paragraph.push_str(line);
        if paragraph.chars().count() > 240 {
            break;
        }
    }
    paragraph
}

fn remove_yaml_key(yaml: &str, key: &str) -> String {
    let mut kept: Vec<&str> = Vec::new();
    let mut skipping = false;
    for line in yaml.lines() {
        let trimmed = line.trim_start();
        let top_level = trimmed.len() == line.len();
        if top_level && !trimmed.is_empty() {
            skipping = false;
            if !trimmed.starts_with('#') {
                if let Some(rest) = line.strip_prefix(key) {
                    if rest.starts_with(':') {
                        skipping = true;
                        continue;
                    }
                }
            }
        }
        if !skipping {
            kept.push(line);
        }
    }
    kept.join("\n")
}

fn ensure_yaml_fields(yaml: &str, name: &str, description: &str) -> String {
    let mut extra = String::new();
    let mut body = yaml.to_string();
    if yaml_scalar(&body, "name").is_none() {
        body = remove_yaml_key(&body, "name");
        extra.push_str(&format!("name: {}\n", yaml_quote(name)));
    }
    if yaml_scalar(&body, "description").is_none() {
        body = remove_yaml_key(&body, "description");
        extra.push_str(&format!("description: {}\n", yaml_quote(description)));
    }
    format!("{extra}{body}")
}

fn yaml_quote(value: &str) -> String {
    format!(
        "\"{}\"",
        value.replace('\\', "\\\\").replace('"', "\\\"")
    )
}

fn filename_stem(filename: &str) -> Option<String> {
    let name = filename
        .rsplit(['/', '\\'])
        .next()
        .unwrap_or(filename)
        .trim();
    let lower = name.to_lowercase();
    let stem = if lower.ends_with(".markdown") {
        &name[..name.len() - ".markdown".len()]
    } else if lower.ends_with(".md") {
        &name[..name.len() - 3]
    } else {
        name
    };
    if stem.is_empty() || stem.eq_ignore_ascii_case("skill") {
        return None;
    }
    clean_value(stem)
}

fn slugify(value: &str) -> String {
    let mut slug = String::new();
    let mut dash = false;
    for character in value.chars() {
        let lower = character.to_lowercase().next().unwrap_or(character);
        if lower.is_ascii_alphanumeric() {
            if dash && !slug.is_empty() {
                slug.push('-');
            }
            dash = false;
            slug.push(lower);
            continue;
        }
        let mapped = match lower {
            'а' => "a",
            'б' => "b",
            'в' => "v",
            'г' => "g",
            'д' => "d",
            'е' | 'ё' => "e",
            'ж' => "zh",
            'з' => "z",
            'и' => "i",
            'й' => "y",
            'к' => "k",
            'л' => "l",
            'м' => "m",
            'н' => "n",
            'о' => "o",
            'п' => "p",
            'р' => "r",
            'с' => "s",
            'т' => "t",
            'у' => "u",
            'ф' => "f",
            'х' => "h",
            'ц' => "ts",
            'ч' => "ch",
            'ш' => "sh",
            'щ' => "sch",
            'ъ' | 'ь' => "",
            'ы' => "y",
            'э' => "e",
            'ю' => "yu",
            'я' => "ya",
            'і' => "i",
            'ї' => "yi",
            'є' => "ye",
            'ґ' => "g",
            _ => {
                dash = true;
                continue;
            }
        };
        if mapped.is_empty() {
            continue;
        }
        if dash && !slug.is_empty() {
            slug.push('-');
        }
        dash = false;
        slug.push_str(mapped);
    }
    let slug = slug.trim_matches('-').to_string();
    if slug.is_empty() {
        return format!("skill-{}", unix_time());
    }
    let trimmed: String = slug.chars().take(64).collect();
    trimmed.trim_end_matches('-').to_string()
}

fn media_url(path: &PathBuf, route: &str) -> Option<String> {    let meta = fs::metadata(path).ok()?;
    if meta.len() == 0 {
        return None;
    }
    let modified = meta
        .modified()
        .ok()
        .and_then(|time| time.duration_since(std::time::UNIX_EPOCH).ok())
        .map(|elapsed| elapsed.as_millis())
        .unwrap_or(0);
    Some(format!(
        "https://yagodka.localhost/{route}?v={}-{}",
        modified,
        meta.len()
    ))
}

fn read_video(path: &PathBuf) -> Option<(Vec<u8>, &'static str)> {
    let bytes = fs::read(path).ok()?;
    if bytes.is_empty() {
        return None;
    }
    let mime = if bytes.len() > 12 && &bytes[4..8] == b"ftyp" {
        "video/mp4"
    } else if bytes.starts_with(&[0x1A, 0x45, 0xDF, 0xA3]) {
        "video/webm"
    } else if bytes.starts_with(b"OggS") {
        "video/ogg"
    } else {
        "video/mp4"
    };
    Some((bytes, mime))
}

fn read_audio(path: &PathBuf) -> Option<(Vec<u8>, &'static str)> {
    let bytes = fs::read(path).ok()?;
    if bytes.is_empty() {
        return None;
    }
    let mime = if bytes.starts_with(b"ID3")
        || (bytes.len() > 1 && bytes[0] == 0xFF && (bytes[1] & 0xE0) == 0xE0)
    {
        "audio/mpeg"
    } else if bytes.len() > 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WAVE" {
        "audio/wav"
    } else if bytes.starts_with(b"OggS") {
        "audio/ogg"
    } else if bytes.starts_with(b"fLaC") {
        "audio/flac"
    } else if bytes.len() > 12 && &bytes[4..8] == b"ftyp" {
        "audio/mp4"
    } else if bytes.starts_with(&[0x1A, 0x45, 0xDF, 0xA3]) {
        "audio/webm"
    } else {
        "audio/mpeg"
    };
    Some((bytes, mime))
}

fn save_media(
    data_url: &str,
    path: &PathBuf,
    prefix: &str,
    limit: usize,
    label: &str,
) -> Result<(), String> {
    let (meta, payload) = data_url
        .split_once(',')
        .ok_or_else(|| format!("Некорректные данные {label}"))?;
    if !meta.starts_with(prefix) || !meta.contains(";base64") {
        return Err(format!("Поддерживаются только файлы {label}"));
    }
    let bytes = base64::engine::general_purpose::STANDARD
        .decode(payload)
        .map_err(|_| format!("Не удалось декодировать {label}"))?;
    if bytes.len() < 64 {
        return Err(format!("Файл {label} повреждён"));
    }
    if bytes.len() > limit {
        return Err(format!(
            "Файл {label} слишком большой (максимум {} МБ)",
            limit / (1024 * 1024)
        ));
    }
    let tmp = path.with_extension("tmp");
    fs::write(&tmp, bytes).map_err(|e| format!("Не удалось сохранить {label}: {e}"))?;
    fs::rename(&tmp, path).map_err(|e| format!("Не удалось сохранить {label}: {e}"))?;
    Ok(())
}

/// Move the old Yagodka profile to the new brand on first launch. The old
/// directory is left in place as a backup, so a failed copy never destroys
/// settings, wallpapers or the WebView2 profile.
pub fn migrate_legacy_dirs() {
    if let Some(appdata) = std::env::var_os("APPDATA") {
        migrate_dir(
            &PathBuf::from(&appdata).join("Yagodka"),
            &PathBuf::from(&appdata).join("FatRacoon"),
        );
    }
    if let Some(local) = std::env::var_os("LOCALAPPDATA") {
        migrate_dir(
            &PathBuf::from(&local).join("Yagodka"),
            &PathBuf::from(&local).join("FatRacoon"),
        );
    }
}

fn migrate_dir(old: &Path, new: &Path) {
    if new.exists() || !old.exists() {
        return;
    }
    let staging = new.with_file_name(
        new.file_name()
            .and_then(|name| name.to_str())
            .map(|name| format!("{name}.migrating"))
            .unwrap_or_else(|| "FatRacoon.migrating".to_string()),
    );
    let _ = fs::remove_dir_all(&staging);
    if copy_dir_all(old, &staging).is_err() {
        let _ = fs::remove_dir_all(&staging);
        return;
    }
    if fs::rename(&staging, new).is_err() {
        let _ = fs::remove_dir_all(&staging);
    }
}

fn copy_dir_all(src: &Path, dst: &Path) -> std::io::Result<()> {
    fs::create_dir_all(dst)?;
    for entry in fs::read_dir(src)? {
        let entry = entry?;
        let file_type = entry.file_type()?;
        let target = dst.join(entry.file_name());
        if file_type.is_dir() {
            copy_dir_all(&entry.path(), &target)?;
        } else if file_type.is_file() {
            fs::copy(entry.path(), target)?;
        }
    }
    Ok(())
}

fn brand_dir(base: PathBuf, name: &str, legacy: &str) -> PathBuf {
    let current = base.join(name);
    if current.exists() {
        return current;
    }
    let old = base.join(legacy);
    if old.exists() {
        return old;
    }
    current
}

pub fn data_dir() -> PathBuf {
    if let Some(appdata) = std::env::var_os("APPDATA") {
        return brand_dir(PathBuf::from(appdata), "FatRacoon", "Yagodka");
    }
    let base = std::env::current_exe()
        .ok()
        .and_then(|path| path.parent().map(PathBuf::from))
        .unwrap_or_else(|| PathBuf::from("."));
    brand_dir(base, "FatRacoonData", "YagodkaData")
}

pub fn local_data_dir() -> PathBuf {
    if let Some(local) = std::env::var_os("LOCALAPPDATA") {
        return brand_dir(PathBuf::from(local), "FatRacoon", "Yagodka");
    }
    data_dir()
}

pub fn log(message: &str) {
    let dir = data_dir();
    let _ = fs::create_dir_all(&dir);
    let path = dir.join("fat-racoon.log");
    let line = format!("[{}] {}\n", unix_time(), message);
    use std::io::Write;
    if let Ok(mut file) = fs::OpenOptions::new().create(true).append(true).open(path) {
        let _ = file.write_all(line.as_bytes());
    }
}

fn unix_time() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}
