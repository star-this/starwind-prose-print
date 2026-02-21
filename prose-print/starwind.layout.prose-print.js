var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// src/starwind.layout.prose-print.js
function defineElement(tagName, elementClass) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, elementClass);
  }
}
function setOrRemoveClass(el, className, on) {
  if (on) el.classList.add(className);
  else el.classList.remove(className);
}
var _SwProsePrint_instances, apply_fn;
var SwProsePrint = class extends HTMLElement {
  constructor() {
    super(...arguments);
    __privateAdd(this, _SwProsePrint_instances);
  }
  static get observedAttributes() {
    return ["compact"];
  }
  connectedCallback() {
    if (!this.style.display) this.style.display = "block";
    this.classList.add("sw-prose");
    __privateMethod(this, _SwProsePrint_instances, apply_fn).call(this);
  }
  attributeChangedCallback() {
    __privateMethod(this, _SwProsePrint_instances, apply_fn).call(this);
  }
};
_SwProsePrint_instances = new WeakSet();
apply_fn = function() {
  setOrRemoveClass(this, "sw-prose-compact", this.hasAttribute("compact"));
};
function defineSwProsePrint() {
  defineElement("sw-prose-print", SwProsePrint);
}
export {
  defineSwProsePrint
};
