#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod inject;
mod opencode;
mod store;

use serde_json::{json, Value};
use std::borrow::Cow;
use std::sync::atomic::{AtomicBool, AtomicU32, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use tao::dpi::{LogicalSize, PhysicalPosition};
use tao::event::{Event, WindowEvent};
use tao::event_loop::{ControlFlow, EventLoopBuilder, EventLoopProxy};
use tao::window::{Icon, ResizeDirection, Window, WindowBuilder};
use wry::http::{header, Request, Response};
use wry::{NewWindowResponse, PageLoadEvent, Rect, WebView, WebViewBuilder, WebContext};

#[cfg(target_os = "windows")]
use tao::platform::windows::{WindowBuilderExtWindows, WindowExtWindows};
#[cfg(target_os = "windows")]
use wry::WebViewBuilderExtWindows;

const SPLASH_HTML: &str = include_str!("../ui/splash.html");

#[derive(Clone, Copy, Debug)]
enum WindowAction {
    Drag,
    Minimize,
    Maximize,
    Close,
    Resize(ResizeDirection),
    Devtools,
    DesktopGlass(bool),
}

#[derive(Clone, Copy, Debug)]
struct BrowserRect {
    x: i32,
    y: i32,
    width: u32,
    height: u32,
}

impl BrowserRect {
    fn to_wry(self) -> Rect {
        Rect {
            position: wry::dpi::PhysicalPosition::new(self.x, self.y).into(),
            size: wry::dpi::PhysicalSize::new(
                self.width.max(1) as i32,
                self.height.max(1) as i32,
            )
            .into(),
        }
    }
}

#[derive(Debug)]
enum BrowserCommand {
    Show {
        rect: Option<BrowserRect>,
        url: Option<String>,
    },
    Hide,
    Bounds(BrowserRect),
    Navigate(String),
    Back,
    Forward,
    Reload,
    Suspend,
    Resume,
    External(String),
    Started(String),
    Loaded(String),
    Title(String),
}

#[derive(Default)]
struct BrowserSession {
    visible: bool,
    child_visible: bool,
    rect: Option<BrowserRect>,
    url: String,
    title: String,
    loading: bool,
    error: Option<String>,
    history: Vec<String>,
    index: usize,
}

impl BrowserSession {
    fn active_rect(&self) -> BrowserRect {
        self.rect.unwrap_or(BrowserRect {
            x: 0,
            y: 0,
            width: 800,
            height: 600,
        })
    }

    fn can_back(&self) -> bool {
        self.index > 0
    }

    fn can_forward(&self) -> bool {
        self.index + 1 < self.history.len()
    }

    fn state(&self) -> Value {
        json!({
            "visible": self.visible,
            "url": self.url,
            "title": self.title,
            "loading": self.loading,
            "canBack": self.can_back(),
            "canForward": self.can_forward(),
            "error": self.error,
        })
    }

    fn note_loaded(&mut self, url: &str) {
        self.loading = false;
        if url.is_empty() || url == "about:blank" {
            return;
        }
        self.url = url.to_string();
        if self.history.get(self.index).is_some_and(|item| item == url) {
            return;
        }
        self.history.truncate(self.index + 1);
        if self.history.last().map_or(true, |item| item != url) {
            self.history.push(url.to_string());
        }
        self.index = self.history.len().saturating_sub(1);
    }
}

enum UserEvent {
    Status(String),
    Ready { pair_url: String, base_url: String },
    Failed(String),
    PageFinished(String),
    Retry,
    WallpaperChanged(Option<String>),
    MediaChanged {
        wallpaper_video: Option<String>,
        intro_video: Option<String>,
    },
    SoundsChanged(Value),
    SkillImported(Value),
    GlassRefresh,
    Window(WindowAction),
    Browser(BrowserCommand),
}

fn main() {
    store::migrate_legacy_dirs();
    if let Err(error) = store::ensure_duo_agents() {
        store::log(&format!("duo agents: {error}"));
    }
    if let Err(error) = store::ensure_builtin_skills() {
        store::log(&format!("builtin skills: {error}"));
    }
    store::log(&format!(
        "starting FatRacoon {} on {}",
        inject::VERSION,
        std::env::consts::OS
    ));

    let store = Arc::new(store::Store::load());
    let revision = Arc::new(AtomicU64::new(0));
    let connecting = Arc::new(AtomicBool::new(false));
    let allowed_origin: Arc<Mutex<Option<String>>> = Arc::new(Mutex::new(None));

    let event_loop = EventLoopBuilder::<UserEvent>::with_user_event().build();
    let proxy = event_loop.create_proxy();

    let (width, height, maximized) = store.window_state();
    let mut window_builder = WindowBuilder::new()
        .with_title("FatRacoon")
        .with_inner_size(LogicalSize::new(width, height))
        .with_min_inner_size(LogicalSize::new(880.0, 560.0))
        .with_decorations(false)
        .with_resizable(true)
        .with_maximized(maximized)
        .with_transparent(true)
        .with_visible(false);

    #[cfg(target_os = "windows")]
    {
        window_builder = window_builder.with_undecorated_shadow(true);
    }

    if let Some(icon) = app_icon() {
        window_builder = window_builder.with_window_icon(Some(icon));
    }

    let window = match window_builder.build(&event_loop) {
        Ok(window) => window,
        Err(error) => {
            let message = format!("Не удалось создать окно FatRacoon: {error}");
            store::log(&message);
            fatal(&message);
            return;
        }
    };

    let settings = store.settings();
    let mut desktop_glass = desktop_glass_enabled(&settings);

    #[cfg(target_os = "windows")]
    {
        apply_window_chrome(&window);
        apply_desktop_glass(&window, desktop_glass);
    }

    if !maximized {
        center_window(&window);
    }

    let wallpaper = store.wallpaper_url();
    let wallpaper_video = store.wallpaper_video_url();
    let intro_video = store.intro_video_url();
    let sounds = store.sounds();
    let launch_id = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|elapsed| elapsed.as_millis() as u64)
        .unwrap_or(0);
    let initialization_script = inject::build(
        &settings,
        wallpaper.as_deref(),
        wallpaper_video.as_deref(),
        intro_video.as_deref(),
        &sounds,
        maximized,
        launch_id,
    );

    let mut web_context = WebContext::new(Some(store::local_data_dir().join("webview2")));

    let ipc_proxy = proxy.clone();
    let ipc_store = store.clone();
    let ipc_revision = revision.clone();

    let page_proxy = proxy.clone();
    let navigation_origin = allowed_origin.clone();

    let webview = {
        let wallpaper_store = store.clone();
        let builder = WebViewBuilder::new_with_web_context(&mut web_context)
            .with_html(SPLASH_HTML)
            .with_initialization_script(initialization_script)
            .with_transparent(true)
            .with_devtools(true)
            .with_custom_protocol("yagodka".into(), move |_id, request| {
                let media = match request.uri().path() {
                    "/wallpaper" => wallpaper_store.wallpaper_image(),
                    "/wallpaper-video" => wallpaper_store.wallpaper_video(),
                    "/intro-video" => wallpaper_store.intro_video(),
                    "/sound/success" => wallpaper_store.sound("success"),
                    "/sound/error" => wallpaper_store.sound("error"),
                    "/sound/notify" => wallpaper_store.sound("notify"),
                    _ => None,
                };
                if let Some((bytes, mime)) = media {
                    return media_response(&request, bytes, mime);
                }
                Response::builder()
                    .status(404)
                    .header(header::CONTENT_TYPE, "text/plain; charset=utf-8")
                    .body(Cow::Borrowed(b"not found".as_slice()))
                    .unwrap()
            })
            .with_ipc_handler(move |request: Request<String>| {
                handle_ipc(
                    request.body(),
                    &ipc_store,
                    &ipc_revision,
                    &ipc_proxy,
                );
            })
            .with_navigation_handler(move |url| {
                let allowed = navigation_origin.lock().ok().and_then(|value| value.clone());
                if is_allowed_url(&url, allowed.as_deref()) {
                    true
                } else {
                    if url.starts_with("http://") || url.starts_with("https://") {
                        open_external(&url);
                    }
                    false
                }
            })
            .with_new_window_req_handler(move |url, _features| {
                if url.starts_with("http://") || url.starts_with("https://") {
                    open_external(&url);
                }
                NewWindowResponse::Deny
            })
            .with_on_page_load_handler(move |event, url| {
                if matches!(event, PageLoadEvent::Finished) {
                    let _ = page_proxy.send_event(UserEvent::PageFinished(url));
                }
            });

        #[cfg(target_os = "windows")]
        let builder = builder.with_https_scheme(true);

        match builder.build(&window) {
            Ok(webview) => webview,
            Err(error) => {
                let message = format!(
                    "Не удалось открыть встроенный браузер WebView2.\n\n{error}\n\nУстановите Microsoft Edge WebView2 Runtime."
                );
                store::log(&message);
                fatal(&message);
                return;
            }
        }
    };

    window.set_visible(true);
    window.set_focus();
    #[cfg(target_os = "windows")]
    schedule_glass_refresh(&proxy);

    start_connect(proxy.clone(), connecting.clone());

    let mut last_status = String::from("Подготовка…");
    let mut last_error: Option<String> = None;
    let mut last_maximized = maximized;
    let mut webview_hidden = false;
    let mut browser: Option<WebView> = None;
    let mut browser_session = BrowserSession::default();

    event_loop.run(move |event, _target, control_flow| {
        *control_flow = ControlFlow::Wait;

        match event {
            Event::WindowEvent { event, .. } => match event {
                WindowEvent::CloseRequested => {
                    persist_window(&store, &window);
                    *control_flow = ControlFlow::Exit;
                }
                WindowEvent::Resized(_) => {
                    let minimized = window.is_minimized();
                    if minimized != webview_hidden {
                        webview_hidden = minimized;
                        let _ = webview.set_visible(!minimized);
                        if let Some(view) = browser.as_ref() {
                            let _ = view.set_visible(!minimized && browser_session.child_visible);
                        }
                    }
                    let current = window.is_maximized();
                    if current != last_maximized {
                        last_maximized = current;
                        set_window_state_script(&webview, current);
                        #[cfg(target_os = "windows")]
                        if !minimized {
                            apply_desktop_glass(&window, desktop_glass);
                            schedule_glass_refresh(&proxy);
                        }
                    }
                }
                _ => {}
            },
            Event::UserEvent(message) => match message {
                UserEvent::Status(text) => {
                    last_status = text.clone();
                    set_splash_status(&webview, &text);
                }
                UserEvent::Ready { pair_url, base_url } => {
                    connecting.store(false, Ordering::SeqCst);
                    last_error = None;
                    last_status = "Открываем интерфейс…".to_string();
                    if let Ok(mut origin) = allowed_origin.lock() {
                        *origin = Some(base_url);
                    }
                    set_splash_status(&webview, &last_status);
                    store::log(&format!("pairing at {}", host_of(&pair_url)));
                    if let Err(error) = webview.load_url(&pair_url) {
                        let message = format!("Не удалось открыть интерфейс OpenCode: {error}");
                        store::log(&message);
                        last_error = Some(message.clone());
                        show_splash_error(&webview, &message);
                    }
                }
                UserEvent::Failed(error) => {
                    connecting.store(false, Ordering::SeqCst);
                    store::log(&format!("connect failed: {error}"));
                    last_error = Some(error.clone());
                    show_splash_error(&webview, &error);
                }
                UserEvent::WallpaperChanged(url) => {
                    let literal =
                        serde_json::to_string(&url).unwrap_or_else(|_| "null".to_string());
                    let _ = webview.evaluate_script(&format!(
                        "window.__yagodkaSetWallpaper && window.__yagodkaSetWallpaper({literal});"
                    ));
                }
                UserEvent::MediaChanged {
                    wallpaper_video,
                    intro_video,
                } => {
                    let payload = json!({
                        "wallpaperVideo": wallpaper_video,
                        "introVideo": intro_video
                    });
                    let literal =
                        serde_json::to_string(&payload).unwrap_or_else(|_| "{}".to_string());
                    let _ = webview.evaluate_script(&format!(
                        "window.__yagodkaSetMedia && window.__yagodkaSetMedia({literal});"
                    ));
                }
                UserEvent::SoundsChanged(sounds) => {
                    let literal =
                        serde_json::to_string(&sounds).unwrap_or_else(|_| "{}".to_string());
                    let _ = webview.evaluate_script(&format!(
                        "window.__yagodkaSetSounds && window.__yagodkaSetSounds({literal});"
                    ));
                }
                UserEvent::SkillImported(result) => {
                    let literal =
                        serde_json::to_string(&result).unwrap_or_else(|_| "{}".to_string());
                    let _ = webview.evaluate_script(&format!(
                        "window.__yagodkaSkillImported && window.__yagodkaSkillImported({literal});"
                    ));
                }
                UserEvent::PageFinished(url) => {
                    if url.starts_with("http://") || url.starts_with("https://") {
                        // A full reload rebuilds the shell UI without the browser
                        // panel, so a native child must not stay on top of it.
                        if browser.is_some() {
                            if let Some(view) = browser.as_ref() {
                                let _ = view.set_visible(false);
                            }
                            browser_session.visible = false;
                            browser_session.child_visible = false;
                        }
                        apply_runtime(&webview, &store, window.is_maximized());
                        set_window_state_script(&webview, window.is_maximized());
                        probe_page(&webview);
                    } else if let Some(error) = last_error.as_deref() {
                        show_splash_error(&webview, error);
                    } else {
                        set_splash_status(&webview, &last_status);
                    }
                }
                UserEvent::Retry => {
                    if !connecting.load(Ordering::SeqCst) {
                        last_error = None;
                        last_status = "Повторная попытка…".to_string();
                        show_splash_loading(&webview, &last_status);
                        start_connect(proxy.clone(), connecting.clone());
                    }
                }
                UserEvent::Window(action) => match action {
                    WindowAction::Drag => {
                        if let Err(error) = window.drag_window() {
                            store::log(&format!("drag failed: {error}"));
                        }
                    }
                    WindowAction::Minimize => window.set_minimized(true),
                    WindowAction::Maximize => {
                        let next = !window.is_maximized();
                        window.set_maximized(next);
                        last_maximized = next;
                        set_window_state_script(&webview, next);
                        persist_window(&store, &window);
                        #[cfg(target_os = "windows")]
                        schedule_glass_refresh(&proxy);
                    }
                    WindowAction::Close => {
                        persist_window(&store, &window);
                        *control_flow = ControlFlow::Exit;
                    }
                    WindowAction::Resize(direction) => {
                        if let Err(error) = window.drag_resize_window(direction) {
                            store::log(&format!("resize failed: {error}"));
                        }
                    }
                    WindowAction::Devtools => webview.open_devtools(),
                    WindowAction::DesktopGlass(enabled) => {
                        desktop_glass = enabled;
                        #[cfg(target_os = "windows")]
                        {
                            apply_desktop_glass(&window, enabled);
                            schedule_glass_refresh(&proxy);
                        }
                        #[cfg(not(target_os = "windows"))]
                        let _ = enabled;
                    }
                },
                UserEvent::Browser(command) => {
                    match command {
                        BrowserCommand::Show { rect, url } => {
                            if let Some(rect) = rect {
                                browser_session.rect = Some(rect);
                            }
                            browser_session.visible = true;
                            browser_session.error = None;
                            if let Some(url) = url {
                                let target = url.trim().to_string();
                                if !target.is_empty() {
                                    if browser_session.child_visible
                                        && browser_session.url == target
                                    {
                                        if let Some(view) = browser.as_ref() {
                                            let _ = view.set_bounds(
                                                browser_session.active_rect().to_wry(),
                                            );
                                            let _ = view.set_visible(true);
                                        }
                                    } else {
                                        navigate_browser(
                                            &window,
                                            &mut browser,
                                            &mut browser_session,
                                            &proxy,
                                            &target,
                                        );
                                    }
                                }
                            } else if !browser_session.url.is_empty() {
                                if let Some(view) = browser.as_ref() {
                                    let _ = view
                                        .set_bounds(browser_session.active_rect().to_wry());
                                    let _ = view.set_visible(true);
                                    browser_session.child_visible = true;
                                } else {
                                    let target = browser_session.url.clone();
                                    navigate_browser(
                                        &window,
                                        &mut browser,
                                        &mut browser_session,
                                        &proxy,
                                        &target,
                                    );
                                }
                            }
                        }
                        BrowserCommand::Hide => {
                            browser_session.visible = false;
                            browser_session.child_visible = false;
                            if let Some(view) = browser.as_ref() {
                                let _ = view.set_visible(false);
                            }
                        }
                        BrowserCommand::Bounds(rect) => {
                            browser_session.rect = Some(rect);
                            if browser_session.child_visible {
                                if let Some(view) = browser.as_ref() {
                                    let _ = view.set_bounds(rect.to_wry());
                                }
                            }
                        }
                        BrowserCommand::Navigate(url) => {
                            let target = url.trim().to_string();
                            if !target.is_empty() {
                                browser_session.visible = true;
                                navigate_browser(
                                    &window,
                                    &mut browser,
                                    &mut browser_session,
                                    &proxy,
                                    &target,
                                );
                            }
                        }
                        BrowserCommand::Back => {
                            if browser_session.can_back() {
                                browser_session.index -= 1;
                                let target =
                                    browser_session.history[browser_session.index].clone();
                                navigate_browser(
                                    &window,
                                    &mut browser,
                                    &mut browser_session,
                                    &proxy,
                                    &target,
                                );
                            }
                        }
                        BrowserCommand::Forward => {
                            if browser_session.can_forward() {
                                browser_session.index += 1;
                                let target =
                                    browser_session.history[browser_session.index].clone();
                                navigate_browser(
                                    &window,
                                    &mut browser,
                                    &mut browser_session,
                                    &proxy,
                                    &target,
                                );
                            }
                        }
                        BrowserCommand::Reload => {
                            let target = browser_session.url.clone();
                            if !target.is_empty() {
                                navigate_browser(
                                    &window,
                                    &mut browser,
                                    &mut browser_session,
                                    &proxy,
                                    &target,
                                );
                            }
                        }
                        BrowserCommand::Suspend => {
                            browser_session.child_visible = false;
                            if let Some(view) = browser.as_ref() {
                                let _ = view.set_visible(false);
                            }
                        }
                        BrowserCommand::Resume => {
                            if browser_session.visible && !browser_session.url.is_empty() {
                                if let Some(view) = browser.as_ref() {
                                    let _ = view
                                        .set_bounds(browser_session.active_rect().to_wry());
                                    let _ = view.set_visible(true);
                                    browser_session.child_visible = true;
                                }
                            }
                        }
                        BrowserCommand::External(url) => {
                            if url.starts_with("http://") || url.starts_with("https://") {
                                open_external(&url);
                            }
                        }
                        BrowserCommand::Started(url) => {
                            browser_session.loading = true;
                            if !url.is_empty() && url != "about:blank" {
                                browser_session.url = url;
                            }
                        }
                        BrowserCommand::Loaded(url) => {
                            browser_session.note_loaded(&url);
                            browser_session.error = None;
                        }
                        BrowserCommand::Title(title) => {
                            if !title.is_empty() {
                                browser_session.title = title;
                            }
                        }
                    }
                    send_browser_state(&webview, &browser_session);
                }
                UserEvent::GlassRefresh => {
                    #[cfg(target_os = "windows")]
                    apply_desktop_glass(&window, desktop_glass);
                }
            },
            _ => {}
        }
    });
}

fn handle_ipc(
    body: &str,
    store: &Arc<store::Store>,
    revision: &Arc<AtomicU64>,
    proxy: &EventLoopProxy<UserEvent>,
) {
    let message: Value = match serde_json::from_str(body) {
        Ok(value) => value,
        Err(_) => return,
    };
    let kind = message.get("type").and_then(Value::as_str).unwrap_or_default();
    let action = message
        .get("action")
        .and_then(Value::as_str)
        .unwrap_or_default();

    match kind {
        "win" => {
            let command = match action {
                "drag" => Some(WindowAction::Drag),
                "minimize" => Some(WindowAction::Minimize),
                "maximize" => Some(WindowAction::Maximize),
                "close" => Some(WindowAction::Close),
                "devtools" => Some(WindowAction::Devtools),
                "desktop-glass" => {
                    let enabled = message
                        .get("enabled")
                        .and_then(Value::as_bool)
                        .unwrap_or(false);
                    let mut settings = store.settings();
                    if let Some(appearance) = settings
                        .get_mut("appearance")
                        .and_then(Value::as_object_mut)
                    {
                        appearance.insert("desktopGlass".to_string(), json!(enabled));
                    }
                    store.save_settings(settings);
                    Some(WindowAction::DesktopGlass(enabled))
                }
                "resize" => message
                    .get("dir")
                    .and_then(Value::as_str)
                    .and_then(parse_direction)
                    .map(WindowAction::Resize),
                _ => None,
            };
            if let Some(command) = command {
                let _ = proxy.send_event(UserEvent::Window(command));
            }
        }
        "browser" => {
            let rect = parse_browser_rect(&message);
            let url = message
                .get("url")
                .and_then(Value::as_str)
                .map(str::trim)
                .filter(|value| !value.is_empty())
                .map(str::to_string);
            let command = match action {
                "show" => Some(BrowserCommand::Show { rect, url }),
                "hide" => Some(BrowserCommand::Hide),
                "bounds" => rect.map(BrowserCommand::Bounds),
                "navigate" => url.map(BrowserCommand::Navigate),
                "back" => Some(BrowserCommand::Back),
                "forward" => Some(BrowserCommand::Forward),
                "reload" => Some(BrowserCommand::Reload),
                "suspend" => Some(BrowserCommand::Suspend),
                "resume" => Some(BrowserCommand::Resume),
                "open-external" => url.map(BrowserCommand::External),
                _ => None,
            };
            if let Some(command) = command {
                let _ = proxy.send_event(UserEvent::Browser(command));
            }
        }
        "settings" if action == "save" => {
            if let Some(payload) = message.get("value") {
                if payload.is_object() {
                    store.save_settings(payload.clone());
                    revision.fetch_add(1, Ordering::SeqCst);
                }
            }
        }
        "wallpaper" => match action {
            "save" => {
                if let Some(data_url) = message.get("dataUrl").and_then(Value::as_str) {
                    match store.save_wallpaper(data_url) {
                        Ok(()) => {
                            revision.fetch_add(1, Ordering::SeqCst);
                            let _ = proxy.send_event(UserEvent::WallpaperChanged(
                                store.wallpaper_url(),
                            ));
                        }
                        Err(error) => store::log(&format!("wallpaper save failed: {error}")),
                    }
                }
            }
            "save-video" => {
                if let Some(data_url) = message.get("dataUrl").and_then(Value::as_str) {
                    match store.save_wallpaper_video(data_url) {
                        Ok(()) => {
                            revision.fetch_add(1, Ordering::SeqCst);
                            let _ = proxy.send_event(UserEvent::MediaChanged {
                                wallpaper_video: store.wallpaper_video_url(),
                                intro_video: store.intro_video_url(),
                            });
                        }
                        Err(error) => store::log(&format!("wallpaper video save failed: {error}")),
                    }
                }
            }
            "clear" => {
                store.clear_wallpaper();
                revision.fetch_add(1, Ordering::SeqCst);
                let _ = proxy.send_event(UserEvent::WallpaperChanged(None));
            }
            "clear-video" => {
                store.clear_wallpaper_video();
                revision.fetch_add(1, Ordering::SeqCst);
                let _ = proxy.send_event(UserEvent::MediaChanged {
                    wallpaper_video: None,
                    intro_video: store.intro_video_url(),
                });
            }
            _ => {}
        },
        "intro" => match action {
            "save-video" => {
                if let Some(data_url) = message.get("dataUrl").and_then(Value::as_str) {
                    match store.save_intro_video(data_url) {
                        Ok(()) => {
                            revision.fetch_add(1, Ordering::SeqCst);
                            let _ = proxy.send_event(UserEvent::MediaChanged {
                                wallpaper_video: store.wallpaper_video_url(),
                                intro_video: store.intro_video_url(),
                            });
                        }
                        Err(error) => store::log(&format!("intro video save failed: {error}")),
                    }
                }
            }
            "clear-video" => {
                store.clear_intro_video();
                revision.fetch_add(1, Ordering::SeqCst);
                let _ = proxy.send_event(UserEvent::MediaChanged {
                    wallpaper_video: store.wallpaper_video_url(),
                    intro_video: None,
                });
            }
            _ => {}
        },
        "skill" if action == "import" => {
            let filename = message
                .get("filename")
                .and_then(Value::as_str)
                .unwrap_or("SKILL.md");
            let content = message
                .get("content")
                .and_then(Value::as_str)
                .unwrap_or_default();
            let result = match store.import_skill(filename, content) {
                Ok(skill) => {
                    store::log(&format!(
                        "skill imported: {} -> {}",
                        skill.id, skill.path
                    ));
                    json!({
                        "ok": true,
                        "id": skill.id,
                        "name": skill.name,
                        "path": skill.path,
                        "updated": skill.updated
                    })
                }
                Err(error) => {
                    store::log(&format!("skill import failed: {error}"));
                    json!({ "ok": false, "error": error })
                }
            };
            let _ = proxy.send_event(UserEvent::SkillImported(result));
        }
        "sound" => match action {            "save" => {
                let event = message.get("event").and_then(Value::as_str).unwrap_or_default();
                if let Some(data_url) = message.get("dataUrl").and_then(Value::as_str) {
                    match store.save_sound(event, data_url) {
                        Ok(()) => {
                            revision.fetch_add(1, Ordering::SeqCst);
                            let _ = proxy.send_event(UserEvent::SoundsChanged(store.sounds()));
                        }
                        Err(error) => {
                            store::log(&format!("sound save failed: {error}"));
                            let _ = proxy.send_event(UserEvent::SoundsChanged(store.sounds()));
                        }
                    }
                }
            }
            "clear" => {
                let event = message.get("event").and_then(Value::as_str).unwrap_or_default();
                store.clear_sound(event);
                revision.fetch_add(1, Ordering::SeqCst);
                let _ = proxy.send_event(UserEvent::SoundsChanged(store.sounds()));
            }
            _ => {}
        },
        "app" if action == "retry" => {
            let _ = proxy.send_event(UserEvent::Retry);
        }
        "log" => {
            let text = message
                .get("message")
                .and_then(Value::as_str)
                .unwrap_or_default();
            let kind = message
                .get("kind")
                .and_then(Value::as_str)
                .unwrap_or("log");
            let source = message
                .get("source")
                .and_then(Value::as_str)
                .unwrap_or_default();
            let line = message.get("line").and_then(Value::as_u64).unwrap_or(0);
            store::log(&format!("js {kind}: {text} ({source}:{line})"));
        }
        _ => {}
    }
}

/// Serves an in-memory image or video to the WebView. Videos get byte-range
/// support so the media element can seek and loop without re-downloading.
fn media_response(
    request: &Request<Vec<u8>>,
    bytes: Vec<u8>,
    mime: &'static str,
) -> Response<Cow<'static, [u8]>> {
    let total = bytes.len();
    if total == 0 {
        return Response::builder()
            .status(404)
            .body(Cow::Borrowed(b"not found".as_slice()))
            .unwrap();
    }
    let range = request
        .headers()
        .get(header::RANGE)
        .and_then(|value| value.to_str().ok())
        .and_then(|value| parse_range(value, total));
    if let Some((start, end)) = range {
        let slice = bytes[start..=end].to_vec();
        return Response::builder()
            .status(206)
            .header(header::CONTENT_TYPE, mime)
            .header(
                header::CONTENT_RANGE,
                format!("bytes {start}-{end}/{total}"),
            )
            .header(header::CONTENT_LENGTH, (end - start + 1).to_string())
            .header(header::ACCEPT_RANGES, "bytes")
            .header(header::CACHE_CONTROL, "no-store")
            .header(header::ACCESS_CONTROL_ALLOW_ORIGIN, "*")
            .body(Cow::Owned(slice))
            .unwrap();
    }
    Response::builder()
        .header(header::CONTENT_TYPE, mime)
        .header(header::CONTENT_LENGTH, total.to_string())
        .header(header::ACCEPT_RANGES, "bytes")
        .header(header::CACHE_CONTROL, "no-store")
        .header(header::ACCESS_CONTROL_ALLOW_ORIGIN, "*")
        .body(Cow::Owned(bytes))
        .unwrap()
}

fn parse_range(value: &str, total: usize) -> Option<(usize, usize)> {
    let spec = value.strip_prefix("bytes=")?;
    let (start, end) = spec.split_once('-')?;
    let start = start.trim();
    let end = end.trim();
    if start.is_empty() {
        let length: usize = end.parse().ok()?;
        if length == 0 {
            return None;
        }
        let start = total.saturating_sub(length);
        return Some((start, total - 1));
    }
    let start: usize = start.parse().ok()?;
    if start >= total {
        return None;
    }
    let end = if end.is_empty() {
        total - 1
    } else {
        end.parse::<usize>().ok()?.min(total - 1)
    };
    if end < start {
        return None;
    }
    Some((start, end))
}

fn start_connect(proxy: EventLoopProxy<UserEvent>, connecting: Arc<AtomicBool>) {
    if connecting.swap(true, Ordering::SeqCst) {
        return;
    }
    std::thread::spawn(move || {
        let status_proxy = proxy.clone();
        let result = opencode::connect(&|message| {
            let _ = status_proxy.send_event(UserEvent::Status(message.to_string()));
        });
        match result {
            Ok(launch) => {
                let _ = proxy.send_event(UserEvent::Ready {
                    pair_url: launch.pair_url,
                    base_url: launch.base_url,
                });
            }
            Err(error) => {
                let _ = proxy.send_event(UserEvent::Failed(error));
            }
        }
    });
}

fn parse_direction(value: &str) -> Option<ResizeDirection> {
    Some(match value {
        "n" => ResizeDirection::North,
        "s" => ResizeDirection::South,
        "e" => ResizeDirection::East,
        "w" => ResizeDirection::West,
        "ne" => ResizeDirection::NorthEast,
        "nw" => ResizeDirection::NorthWest,
        "se" => ResizeDirection::SouthEast,
        "sw" => ResizeDirection::SouthWest,
        _ => return None,
    })
}

fn set_splash_status(webview: &WebView, status: &str) {
    let text = serde_json::to_string(status).unwrap_or_else(|_| "\"\"".to_string());
    let _ = webview.evaluate_script(&format!(
        "window.__yagodkaSetStatus && window.__yagodkaSetStatus({text});"
    ));
}

fn show_splash_error(webview: &WebView, message: &str) {
    let text = serde_json::to_string(message).unwrap_or_else(|_| "\"\"".to_string());
    let _ = webview.evaluate_script(&format!(
        "window.__yagodkaShowError && window.__yagodkaShowError({text});"
    ));
}

fn show_splash_loading(webview: &WebView, status: &str) {
    let text = serde_json::to_string(status).unwrap_or_else(|_| "\"\"".to_string());
    let _ = webview.evaluate_script(&format!(
        "window.__yagodkaShowLoading && window.__yagodkaShowLoading({text});"
    ));
}

fn set_window_state_script(webview: &WebView, maximized: bool) {
    let _ = webview.evaluate_script(&format!(
        "window.__yagodkaSetWindowState && window.__yagodkaSetWindowState({maximized});"
    ));
}

fn apply_runtime(webview: &WebView, store: &store::Store, maximized: bool) {
    let settings = store.settings();
    let wallpaper = store.wallpaper_url();
    let media = json!({
        "wallpaperVideo": store.wallpaper_video_url(),
        "introVideo": store.intro_video_url(),
        "sounds": store.sounds()
    });
    let settings_json = serde_json::to_string(&settings).unwrap_or_else(|_| "{}".to_string());
    let wallpaper_json =
        serde_json::to_string(&wallpaper).unwrap_or_else(|_| "null".to_string());
    let media_json = serde_json::to_string(&media).unwrap_or_else(|_| "{}".to_string());
    // PageFinished can arrive before theme.js has defined __yagodkaApply. A
    // one-shot call would silently drop the current settings and leave the
    // stale snapshot from the initialization script in charge. Retry briefly
    // instead; this also covers a slow first paint after a full reload.
    let _ = webview.evaluate_script(&format!(
        "(function(){{var n=0;function go(){{if(typeof window.__yagodkaApply==='function'){{window.__yagodkaApply({settings_json}, {wallpaper_json}, {media_json}, {maximized});}}else if(n++<200){{window.setTimeout(go,25);}}}}go();}})();"
    ));
}

fn probe_page(webview: &WebView) {
    let _ = webview.evaluate_script_with_callback(
        "JSON.stringify({href:location.href,ready:document.readyState,boot:!!window.__YAGODKA_BOOT__,bootObj:!!window.__YAGODKA__,ui:!!document.getElementById('yagodka-ui'),themed:document.documentElement.hasAttribute('data-yagodka'),style:!!document.getElementById('yagodka-theme'),error:window.__yagodkaLastError||null,bodyChildren:document.body?document.body.children.length:0})",
        |result| store::log(&format!("probe: {result}")),
    );
}

fn persist_window(store: &store::Store, window: &Window) {
    let (fallback_width, fallback_height, _) = store.window_state();
    let maximized = window.is_maximized();
    let (width, height) = if maximized {
        (fallback_width, fallback_height)
    } else {
        let size = window.inner_size();
        let scale = window.scale_factor();
        let width = (size.width as f64 / scale).round();
        let height = (size.height as f64 / scale).round();
        if width >= 640.0 && height >= 400.0 {
            (width, height)
        } else {
            (fallback_width, fallback_height)
        }
    };
    store.save_window(json!({
        "width": width,
        "height": height,
        "maximized": maximized
    }));
}

fn center_window(window: &Window) {
    let Some(monitor) = window.primary_monitor() else {
        return;
    };
    let screen = monitor.size();
    let origin = monitor.position();
    let outer = window.outer_size();
    let x = origin.x + ((screen.width as i32 - outer.width as i32) / 2).max(0);
    let y = origin.y + ((screen.height as i32 - outer.height as i32) / 2).max(0);
    window.set_outer_position(PhysicalPosition::new(x, y));
}

fn is_allowed_url(url: &str, allowed_origin: Option<&str>) -> bool {
    let lower = url.to_ascii_lowercase();
    if lower.starts_with("data:") || lower.starts_with("about:") || lower.starts_with("blob:") {
        return true;
    }
    if lower.starts_with("http://127.0.0.1:")
        || lower.starts_with("http://localhost:")
        || lower.starts_with("http://[::1]:")
        || lower == "http://127.0.0.1"
        || lower == "http://localhost"
        || lower == "http://[::1]"
    {
        return true;
    }
    if let Some(origin) = allowed_origin {
        let origin = origin.trim_end_matches('/');
        if url == origin
            || url
                .strip_prefix(origin)
                .is_some_and(|rest| rest.starts_with('/'))
        {
            return true;
        }
    }
    false
}

fn host_of(url: &str) -> &str {
    url.split_once("://")
        .map(|(_, rest)| rest)
        .unwrap_or(url)
        .split('/')
        .next()
        .unwrap_or(url)
}

fn parse_browser_rect(message: &Value) -> Option<BrowserRect> {
    let rect = message.get("rect")?;
    let number = |key: &str| {
        rect.get(key)
            .and_then(Value::as_f64)
            .map(|value| value.round() as i64)
    };
    let x = number("x")?;
    let y = number("y")?;
    let width = number("width")?.clamp(1, 20_000) as u32;
    let height = number("height")?.clamp(1, 20_000) as u32;
    Some(BrowserRect {
        x: x.clamp(-20_000, 20_000) as i32,
        y: y.clamp(-20_000, 20_000) as i32,
        width,
        height,
    })
}

fn create_browser_webview(
    window: &Window,
    rect: BrowserRect,
    proxy: &EventLoopProxy<UserEvent>,
) -> Result<WebView, String> {
    let mut context = WebContext::new(Some(store::local_data_dir().join("webview2-browser")));
    let new_window_proxy = proxy.clone();
    let load_proxy = proxy.clone();
    let title_proxy = proxy.clone();
    let builder = WebViewBuilder::new_with_web_context(&mut context)
        .with_bounds(rect.to_wry())
        .with_visible(false)
        .with_focused(false)
        .with_devtools(true)
        .with_navigation_handler(move |url| {
            let lower = url.to_ascii_lowercase();
            if lower.starts_with("http://")
                || lower.starts_with("https://")
                || lower.starts_with("about:")
                || lower.starts_with("data:")
            {
                return true;
            }
            if lower.starts_with("mailto:") || lower.starts_with("tel:") {
                open_external(&url);
            }
            false
        })
        .with_new_window_req_handler(move |url, _features| {
            if url.starts_with("http://") || url.starts_with("https://") {
                let _ = new_window_proxy
                    .send_event(UserEvent::Browser(BrowserCommand::Navigate(url)));
            } else if url.starts_with("mailto:") || url.starts_with("tel:") {
                open_external(&url);
            }
            NewWindowResponse::Deny
        })
        .with_on_page_load_handler(move |event, url| {
            let command = match event {
                PageLoadEvent::Started => BrowserCommand::Started(url),
                PageLoadEvent::Finished => BrowserCommand::Loaded(url),
            };
            let _ = load_proxy.send_event(UserEvent::Browser(command));
        })
        .with_document_title_changed_handler(move |title| {
            let _ = title_proxy.send_event(UserEvent::Browser(BrowserCommand::Title(title)));
        });
    builder.build_as_child(window).map_err(|error| error.to_string())
}

fn browser_child<'a>(
    window: &Window,
    browser: &'a mut Option<WebView>,
    session: &mut BrowserSession,
    proxy: &EventLoopProxy<UserEvent>,
) -> Option<&'a mut WebView> {
    if browser.is_none() {
        match create_browser_webview(window, session.active_rect(), proxy) {
            Ok(view) => *browser = Some(view),
            Err(error) => {
                let message = format!("Не удалось открыть панель браузера: {error}");
                store::log(&message);
                session.error = Some(message);
                session.loading = false;
                return None;
            }
        }
    }
    browser.as_mut()
}

fn navigate_browser(
    window: &Window,
    browser: &mut Option<WebView>,
    session: &mut BrowserSession,
    proxy: &EventLoopProxy<UserEvent>,
    url: &str,
) {
    if !(url.starts_with("http://") || url.starts_with("https://")) {
        session.loading = false;
        session.error = Some("Можно открывать только адреса http:// и https://.".to_string());
        return;
    }
    session.visible = true;
    session.url = url.to_string();
    session.loading = true;
    session.error = None;
    let rect = session.active_rect();
    let Some(view) = browser_child(window, browser, session, proxy) else {
        return;
    };
    let _ = view.set_bounds(rect.to_wry());
    if let Err(error) = view.load_url(url) {
        session.loading = false;
        session.error = Some(format!("Не удалось открыть адрес: {error}"));
        let _ = view.set_visible(false);
        session.child_visible = false;
        return;
    }
    let _ = view.set_visible(true);
    session.child_visible = true;
}

fn send_browser_state(webview: &WebView, session: &BrowserSession) {
    let literal = serde_json::to_string(&session.state()).unwrap_or_else(|_| "{}".to_string());
    let _ = webview.evaluate_script(&format!(
        "window.__yagodkaBrowser && window.__yagodkaBrowser({literal});"
    ));
}

fn open_external(url: &str) {
    #[cfg(target_os = "windows")]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        let _ = std::process::Command::new("cmd")
            .args(["/C", "start", "", url])
            .creation_flags(CREATE_NO_WINDOW)
            .spawn();
    }
    #[cfg(not(target_os = "windows"))]
    {
        let _ = std::process::Command::new("xdg-open").arg(url).spawn();
    }
}

fn app_icon() -> Option<Icon> {
    const SIZE: u32 = 256;
    let rgba = include_bytes!("../ui/fat-racoon-256.rgba").to_vec();
    if rgba.len() != (SIZE * SIZE * 4) as usize {
        return None;
    }
    Icon::from_rgba(rgba, SIZE, SIZE).ok()
}

#[cfg(target_os = "windows")]
fn apply_window_chrome(window: &Window) {
    const DWMWA_WINDOW_CORNER_PREFERENCE: u32 = 33;
    const DWMWCP_ROUND: i32 = 2;
    let hwnd = window.hwnd();
    unsafe {
        let preference: i32 = DWMWCP_ROUND;
        let _ = DwmSetWindowAttribute(
            hwnd,
            DWMWA_WINDOW_CORNER_PREFERENCE,
            &preference as *const _ as *const std::ffi::c_void,
            std::mem::size_of::<i32>() as u32,
        );
    }
}

#[cfg(target_os = "windows")]
#[link(name = "dwmapi")]
extern "system" {
    fn DwmSetWindowAttribute(
        hwnd: isize,
        attribute: u32,
        value: *const std::ffi::c_void,
        size: u32,
    ) -> i32;
}

#[cfg(target_os = "windows")]
fn desktop_glass_enabled(settings: &Value) -> bool {
    settings
        .get("appearance")
        .and_then(|appearance| appearance.get("desktopGlass"))
        .and_then(Value::as_bool)
        .unwrap_or(false)
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct AccentPolicy {
    state: i32,
    flags: i32,
    gradient_color: u32,
    animation_id: i32,
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct WindowCompositionAttributeData {
    attribute: i32,
    data: *mut std::ffi::c_void,
    size_of_data: usize,
}

#[cfg(target_os = "windows")]
#[repr(C)]
struct OsVersionInfoW {
    size: u32,
    major: u32,
    minor: u32,
    build: u32,
    platform: u32,
    csd: [u16; 128],
}

#[cfg(target_os = "windows")]
#[link(name = "ntdll")]
extern "system" {
    fn RtlGetVersion(info: *mut OsVersionInfoW) -> i32;
}

#[cfg(target_os = "windows")]
fn windows_build() -> u32 {
    let mut info = OsVersionInfoW {
        size: std::mem::size_of::<OsVersionInfoW>() as u32,
        major: 0,
        minor: 0,
        build: 0,
        platform: 0,
        csd: [0; 128],
    };
    let status = unsafe { RtlGetVersion(&mut info) };
    if status == 0 {
        info.build
    } else {
        0
    }
}

/// The acrylic accent state is known to lose its blur when a Windows 10 window
/// is maximized or resized. Blur-behind is less fancy but stable there, while
/// Windows 11 keeps the real acrylic material. A delayed refresh after the
/// window settles makes the effect survive the maximize animation.
#[cfg(target_os = "windows")]
static LAST_GLASS_MODE: AtomicU32 = AtomicU32::new(u32::MAX);

#[cfg(target_os = "windows")]
fn schedule_glass_refresh(proxy: &EventLoopProxy<UserEvent>) {
    let proxy = proxy.clone();
    std::thread::spawn(move || {
        std::thread::sleep(std::time::Duration::from_millis(180));
        let _ = proxy.send_event(UserEvent::GlassRefresh);
    });
}

/// Enables the desktop blur behind the transparent WebView. The webview itself
/// stays transparent; the page only paints its glass surfaces, so the desktop
/// remains visible through the window.
#[cfg(target_os = "windows")]
fn apply_desktop_glass(window: &Window, enabled: bool) {
    const WCA_ACCENT_POLICY: i32 = 19;
    const ACCENT_DISABLED: i32 = 0;
    const ACCENT_ENABLE_BLURBEHIND: i32 = 3;
    const ACCENT_ENABLE_ACRYLICBLURBEHIND: i32 = 4;
    // 0xAABBGGRR: dark smoked glass with a slight berry tint.
    const GLASS_TINT: u32 = 0x8c141018;

    let acrylic = windows_build() >= 22000;
    let mode = if enabled {
        if acrylic {
            ACCENT_ENABLE_ACRYLICBLURBEHIND as u32
        } else {
            ACCENT_ENABLE_BLURBEHIND as u32
        }
    } else {
        ACCENT_DISABLED as u32
    };
    let previous = LAST_GLASS_MODE.load(Ordering::Relaxed);

    let mut policy = if enabled {
        AccentPolicy {
            state: if acrylic {
                ACCENT_ENABLE_ACRYLICBLURBEHIND
            } else {
                ACCENT_ENABLE_BLURBEHIND
            },
            // Acrylic uses the gradient tint; blur-behind does not draw a
            // border, so its flags stay empty.
            flags: if acrylic { 2 } else { 0 },
            gradient_color: GLASS_TINT,
            animation_id: 0,
        }
    } else {
        AccentPolicy {
            state: ACCENT_DISABLED,
            flags: 0,
            gradient_color: 0,
            animation_id: 0,
        }
    };
    let mut data = WindowCompositionAttributeData {
        attribute: WCA_ACCENT_POLICY,
        data: &mut policy as *mut _ as *mut std::ffi::c_void,
        size_of_data: std::mem::size_of::<AccentPolicy>(),
    };

    // SetWindowCompositionAttribute is undocumented and is not present in
    // user32.lib, so resolve it at runtime.
    type SetWindowCompositionAttribute =
        unsafe extern "system" fn(isize, *mut WindowCompositionAttributeData) -> i32;
    let user32: Vec<u16> = "user32.dll\0".encode_utf16().collect();
    let entry = b"SetWindowCompositionAttribute\0";
    let applied = unsafe {
        let module = GetModuleHandleW(user32.as_ptr());
        if module == 0 {
            store::log("desktop glass: user32.dll not found");
            return;
        }
        let procedure = GetProcAddress(module, entry.as_ptr());
        if procedure.is_null() {
            store::log("desktop glass: SetWindowCompositionAttribute not available");
            return;
        }
        let set_attribute: SetWindowCompositionAttribute = std::mem::transmute(procedure);
        set_attribute(window.hwnd(), &mut data)
    };
    if applied == 0 {
        store::log("desktop glass: SetWindowCompositionAttribute failed");
    } else if previous != mode {
        LAST_GLASS_MODE.store(mode, Ordering::Relaxed);
        store::log(if !enabled {
            "desktop glass: off"
        } else if acrylic {
            "desktop glass: acrylic on (windows 11)"
        } else {
            "desktop glass: blur-behind on (windows 10)"
        });
    }
}

#[cfg(target_os = "windows")]
#[link(name = "kernel32")]
extern "system" {
    fn GetModuleHandleW(name: *const u16) -> isize;
    fn GetProcAddress(module: isize, name: *const u8) -> *const std::ffi::c_void;
}

fn fatal(message: &str) {
    #[cfg(target_os = "windows")]
    {
        let text: Vec<u16> = message.encode_utf16().chain(std::iter::once(0)).collect();
        let caption: Vec<u16> = "FatRacoon".encode_utf16().chain(std::iter::once(0)).collect();
        unsafe {
            MessageBoxW(0, text.as_ptr(), caption.as_ptr(), 0x10);
        }
    }
    #[cfg(not(target_os = "windows"))]
    {
        eprintln!("{message}");
    }
}

#[cfg(target_os = "windows")]
#[link(name = "user32")]
extern "system" {
    fn MessageBoxW(
        hwnd: isize,
        text: *const u16,
        caption: *const u16,
        flags: u32,
    ) -> i32;
}
