const PRESETS = {
    rust: "#d34516",
    javascript: "#f7df1e"
};

class UIPill extends HTMLElement {
    static observedAttributes = ["preset", "color"];

    connectedCallback() {
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    static #isLightColor(hex) {
        const rgb = parseInt(hex.replace(/^#/, ''), 16);
        const r = (rgb >> 16) & 0xff;
        const g = (rgb >> 8) & 0xff;
        const b = rgb & 0xff;

        const linearize = (channel) => {
            const srgb = channel / 255;

            if (srgb < 0.04045) {
                return srgb / 12.92;
            } else {
                return ((srgb + 0.055) / 1.055) ** 2.4
            }
        }

        const lr = linearize(r);
        const lg = linearize(g);
        const lb = linearize(b);
        const lum = (0.2126 * lr) + (0.7152 * lg) + (0.0722 * lb);

        return lum > 0.179;
    }

    #sync() {
        const preset = this.getAttribute("preset")?.trim().toLowerCase();
        const explicit = this.getAttribute("color")?.trim();
        const color = explicit || (preset ? PRESETS[preset] : undefined);

        if (!color) {
            this.style.removeProperty("--color");
            this.removeAttribute("light-color");
            return;
        }

        this.style.setProperty("--color", color);
        this.toggleAttribute("light-color", UIPill.#isLightColor(color));
    }
}

customElements.define("ui-pill", UIPill);
