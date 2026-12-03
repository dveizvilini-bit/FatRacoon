use serde_json::Value;

pub const VERSION: &str = "0.1.0";

pub fn build(
    settings: &Value,
    wallpaper: Option<&str>,
    wallpaper_video: Option<&str>,
    intro_video: Option<&str>,
    sounds: &Value,
    maximized: bool,
    launch_id: u64,
) -> String {
    let settings_json =
        serde_json::to_string(settings).unwrap_or_else(|_| "{}".to_string());
    let wallpaper_literal = wallpaper
        .map(js_string)
        .unwrap_or_else(|| "null".to_string());
    let wallpaper_video_literal = wallpaper_video
        .map(js_string)
        .unwrap_or_else(|| "null".to_string());
    let intro_video_literal = intro_video
        .map(js_string)
        .unwrap_or_else(|| "null".to_string());
    let sounds_json = serde_json::to_string(sounds).unwrap_or_else(|_| "{}".to_string());
    let css_literal = js_string(include_str!("../ui/theme.css"));
    let js = include_str!("../ui/theme.js");

    format!(
        r#"(function () {{
  try {{
    if (window.__YAGODKA_BOOT__) return;
    window.__YAGODKA_BOOT__ = true;
    window.__YAGODKA__ = {{
      version: {version},
      settings: JSON.parse({settings}),
      wallpaper: {wallpaper},
      wallpaperVideo: {wallpaper_video},
      introVideo: {intro_video},
      sounds: JSON.parse({sounds}),
      maximized: {maximized},
      launchId: {launch_id}
    }};
    var report = function (kind, message, source, line, column) {{
      window.__yagodkaLastError = kind + ": " + message;
      try {{
        if (window.ipc && typeof window.ipc.postMessage === "function") {{
          window.ipc.postMessage(JSON.stringify({{
            type: "log",
            action: "js",
            kind: kind,
            message: String(message),
            source: String(source || ""),
            line: line || 0,
            column: column || 0
          }}));
        }}
      }} catch (ignored) {{}}
    }};
    window.addEventListener("error", function (event) {{
      report("error", event.message, event.filename, event.lineno, event.colno);
    }});
    window.addEventListener("unhandledrejection", function (event) {{
      var reason = event.reason;
      report(
        "rejection",
        reason && reason.message ? reason.message : String(reason),
        "",
        0,
        0
      );
    }});
    var http = location.protocol === "http:" || location.protocol === "https:";
    if (!http) return;
    if (window.top !== window.self) return;
    // WebView2 runs this before <html> exists. Wait for the element, then add
    // the stylesheet and let theme.js take over (it waits for <body> itself).
    window.__yagodkaRunTheme = function () {{
{js}
    }};
    var start = function () {{
      if (!document.documentElement) {{
        window.setTimeout(start, 8);
        return;
      }}
      try {{
        if (!document.getElementById("yagodka-theme")) {{
          var style = document.createElement("style");
          style.id = "yagodka-theme";
          style.textContent = {css};
          document.documentElement.appendChild(style);
        }}
      }} catch (error) {{
        report("style", error && error.message ? error.message : String(error), "", 0, 0);
      }}
      try {{
        window.__yagodkaRunTheme();
      }} catch (error) {{
        report("theme", error && error.stack ? error.stack : String(error), "", 0, 0);
      }}
    }};
    start();
  }} catch (error) {{
    window.__yagodkaLastError = "boot: " + (error && error.message ? error.message : String(error));
    try {{
      if (window.ipc && typeof window.ipc.postMessage === "function") {{
        window.ipc.postMessage(JSON.stringify({{
          type: "log",
          action: "js",
          kind: "boot",
          message: String(error && error.stack ? error.stack : error)
        }}));
      }}
    }} catch (ignored) {{}}
  }}
}})();
"#,
        version = js_string(VERSION),
        settings = js_string(&settings_json),
        wallpaper = wallpaper_literal,
        wallpaper_video = wallpaper_video_literal,
        intro_video = intro_video_literal,
        sounds = js_string(&sounds_json),
        maximized = if maximized { "true" } else { "false" },
        launch_id = launch_id,
        css = css_literal,
        js = js,
    )
}

fn js_string(value: &str) -> String {
    let mut out = String::with_capacity(value.len() + 2);
    out.push('"');
    for ch in value.chars() {
        match ch {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            '\u{2028}' => out.push_str("\\u2028"),
            '\u{2029}' => out.push_str("\\u2029"),
            ch if (ch as u32) < 0x20 => {
                out.push_str(&format!("\\u{:04x}", ch as u32));
            }
            ch => out.push(ch),
        }
    }
    out.push('"');
    out
}
