type FormElementResult = {
    type: 'input' | 'textarea' | 'select'
    value: string
    additions: NamedNodeMap
}

function processFormElement(id: string, typeOfElement: 'input' | 'textarea' | 'select'): FormElementResult | null {
    const element = document.getElementById(id)

    if (!element) return null

    switch (typeOfElement) {
        case 'input':
            if (!(element instanceof HTMLInputElement)) return null
            break

        case 'textarea':
            if (!(element instanceof HTMLTextAreaElement)) return null
            break

        case 'select':
            if (!(element instanceof HTMLSelectElement)) return null
            break

        default:
            return null
    }

    return {
        type: typeOfElement,
        value: element.value,
        additions: element.attributes
    }
}