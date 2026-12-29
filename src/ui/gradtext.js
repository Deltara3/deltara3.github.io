class UIGradText extends HTMLElement {
    static observedAttributes = ["deg", "from", "to"];

    connectedCallback() {
        for (const prop of UIGradText.observedAttributes) {
            this.#sync(prop, this.getAttribute(prop));
        }
    }

    attributeChangedCallback(prop, _oldValue, newValue) {
        this.#sync(prop, newValue);
    }

    #sync(prop, value) {
        this.style[value ? "setProperty" : "removeProperty"](`--${prop}`, value);
    }
}

customElements.define("ui-gradtext", UIGradText);
