function getInputValue(id: string): string | null {
    let element = document.getElementById(id) as HTMLInputElement;

    if(element && element.tagName === "INPUT") {
        return element.value;
    }

    return null
}