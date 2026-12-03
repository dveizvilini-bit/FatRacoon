fn main() {
    println!("cargo:rerun-if-changed=ui/fat-racoon.ico");
    if std::env::var_os("CARGO_CFG_TARGET_OS").as_deref() == Some(std::ffi::OsStr::new("windows")) {
        let mut resource = winres::WindowsResource::new();
        resource.set_icon("ui/fat-racoon.ico");
        resource.set("FileDescription", "FatRacoon");
        resource.set("ProductName", "FatRacoon");
        resource.set("OriginalFilename", "FatRacoon.exe");
        if let Err(error) = resource.compile() {
            println!("cargo:warning=failed to embed icon: {error}");
        }
    }
}
