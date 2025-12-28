function createElement(elementId: string | null, elementName: string | null):HTMLElement | null {
    if(elementName) {
        let element = document.createElement(elementName);
        element.id = elementId ?? "domyslneId"
        return element
    }
    return null
}

function safeQuerySelector(selector: string, ctor: typeof HTMLElement) {
    const el = document.querySelector(selector) as HTMLElement | null;

    if (!el) {
        throw new Error(`Brak elementu "${selector}"`);
    }

    if (!(el instanceof ctor)) {
        throw new Error(`Typ elementu nie zgadza się "${selector}"`);
    }

    return el as InstanceType<typeof ctor>;
}

let l1 = createElement("imieL", "label")
let i1 = createElement("imie", "input")

let l2 = createElement("nazwiskoL", "label")
let i2 = createElement("nazwisko", "input")

let l3 = createElement("hasloL", "label")
let i3 = createElement("hasloL", "input")

let b1 = createElement("przycisk", "button")

if(l1) {
    document.body.appendChild(l1);

    l1 = safeQuerySelector("#imieL", HTMLLabelElement)
    l1.textContent = "Imie: "
}

if(i1) {
    document.body.appendChild(i1);
    document.body.appendChild(document.createElement("br"));
}

if(l2) {
    document.body.appendChild(l2);
    l2 = safeQuerySelector("#nazwiskoL", HTMLLabelElement)
    l2.textContent = "Nazwisko: "

}

if(i2) {
    document.body.appendChild(i2);
    document.body.appendChild(document.createElement("br"));
}

if(l3) {
    document.body.appendChild(l3);
    l3 = safeQuerySelector("#hasloL", HTMLLabelElement)
    l3.textContent = "Haslo: "
}

if(i3) {
    document.body.appendChild(i3);
    document.body.appendChild(document.createElement("br"));
}

if(b1) {
    document.body.appendChild(b1);
    b1 = safeQuerySelector("#przycisk", HTMLButtonElement)
    b1.textContent = "Zarejestruj sie"
}