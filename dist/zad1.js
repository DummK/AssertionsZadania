"use strict";
function getInputValue(id) {
    let element = document.getElementById(id);
    if (element && element.tagName === "INPUT") {
        return element.value;
    }
    return null;
}
