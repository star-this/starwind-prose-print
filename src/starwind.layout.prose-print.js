function defineElement(tagName, elementClass) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, elementClass);
  }
}

function setOrRemoveClass(el, className, on) {
  if (on) el.classList.add(className);
  else el.classList.remove(className);
}

/*
  Note: print behavior is mostly CSS-driven (via @media print).
  This custom element exists to give you a semantic wrapper tag for “printable
  prose”, and to ensure the current class-based prose/print CSS applies without
  requiring the author to remember classes.

  If you don't want/need this element, you can omit this JS and just use
  <article class="sw-prose">...</article>.
*/
class SwProsePrint extends HTMLElement {
  static get observedAttributes() {
    return ["compact"];
  }

  connectedCallback() {
    if (!this.style.display) this.style.display = "block";
    this.classList.add("sw-prose");
    this.#apply();
  }

  attributeChangedCallback() {
    this.#apply();
  }

  #apply() {
    setOrRemoveClass(this, "sw-prose-compact", this.hasAttribute("compact"));
  }
}

export function defineSwProsePrint() {
  defineElement("sw-prose-print", SwProsePrint);
}
