class FlagIcon extends HTMLElement {
  constructor() {
    super();
    this._countryCode = null;
    this._iconEl = document.createElement("span");
    this._iconEl.style.marginRight = "6px";
    this._iconEl.style.display = "inline-flex";
    this._iconEl.style.verticalAlign = "middle";
  }

  static get observedAttributes() {
    return ["country"];
  }

  connectedCallback() {
    if (!this._iconEl.parentNode) {
      this.prepend(this._iconEl);
    }
    this._updateRendering();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "country" && oldValue !== newValue) {
      this._countryCode = newValue ? newValue.toLowerCase() : null;
      this._updateRendering();
    }
  }

  get country() {
    return this._countryCode;
  }

  set country(v) {
    if (v) {
      this.setAttribute("country", v);
    } else {
      this.removeAttribute("country");
    }
  }

  _updateRendering() {
    const flags = {
      vi: `<svg width="20" height="14" viewBox="0 0 30 20">
             <rect width="30" height="20" fill="#da251d"/>
             <polygon points="15,4 17.9,13 10.2,7.4 19.8,7.4 12.1,13" fill="#ffff00"/>
           </svg>`,
      us: `<svg width="20" height="14" viewBox="0 0 30 20">
             <rect width="30" height="20" fill="#b22234"/>
             <rect y="3" width="30" height="3" fill="#fff"/>
             <rect y="9" width="30" height="3" fill="#fff"/>
             <rect y="15" width="30" height="3" fill="#fff"/>
             <rect width="12" height="11" fill="#3c3b6e"/>
           </svg>`,
      jp: `<svg width="20" height="14" viewBox="0 0 30 20">
             <rect width="30" height="20" fill="#fff" stroke="#ddd"/>
             <circle cx="15" cy="10" r="5" fill="#bc002d"/>
           </svg>`
    };

    this._iconEl.innerHTML = flags[this._countryCode] || "";
  }
}
customElements.define("flag-icon", FlagIcon);
