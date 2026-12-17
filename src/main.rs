mod shell;
use dioxus::prelude::*;
use shell::ShellMode;

fn main() {
    launch(App)
}

#[allow(non_snake_case)]
pub fn App() -> Element {
    let shell = use_context_provider(|| Signal::new(ShellMode::detect()));

    rsx! {
        match shell() {
            ShellMode::Dwm => rsx! { },
            ShellMode::Springboard => rsx! { }
        }
    }
}
