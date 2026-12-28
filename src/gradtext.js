class GradText extends HTMLElement {
    static observedAttributes = ["deg", "from", "to"];

    connectedCallback() {
        this.syncVars();
    }

    attributeChangedCallback() {
        this.syncVars();
    }

    syncVars() {
        for (const prop of ["deg", "from", "to"]) {
            const value = this.getAttribute(prop);

            if (value) {
                this.style.setProperty(`--${prop}`, value);
            } else {
                this.style.removeProperty(`--${prop}`);
            }
        }
    }
}

customElements.define("grad-text", GradText);
