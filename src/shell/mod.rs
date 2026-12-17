use dioxus::prelude::*;

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum ShellMode {
    Dwm,
    Springboard
}

impl ShellMode {
    pub fn detect() -> Self {
        let is_touch = web_sys::window().and_then(|win| {
            win.match_media("(pointer: coarse) and (hover: none)")
                .ok()
                .flatten()
        })
        .map(|mql| mql.matches())
        .unwrap_or(false);

        if is_touch {
            Self::Springboard
        } else {
            Self::Dwm
        }
    }

    pub fn use_signal() -> Signal<Self> {
        use_context::<Signal<Self>>()
    }
}
