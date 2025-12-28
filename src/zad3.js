"use strict";
function createElement(elementId, elementName) {
    if (elementName) {
        let element = document.createElement(elementName);
        element.id = elementId !== null && elementId !== void 0 ? elementId : "domyslneId";
        return element;
    }
    return null;
}
function safeQuerySelector(selector, t) {
    const temp = document.querySelector(selector);
    if (!temp) {
        throw new Error(`Brak elementu "${selector}"`);
    }
    if (!(temp instanceof t)) {
        throw new Error(`Typ elementu nie zgadza się "${selector}"`);
    }
    return temp;
}
let l1 = createElement("imie", "label");
l1 = safeQuerySelector("label", HTMLInputElement);
l1.textContent = "Hej";
document.body.appendChild(l1);
