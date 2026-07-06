// Prima funzione (Named Export) (...)
export function addContacts(object, contactList) {
    return {
        ...object,           // Clona tutte le proprietà dell'oggetto originale (Immutabilità)
        contacts: contactList // Aggiunge la nuova proprietà con la lista di nomi
    };
}

// Seconda funzione (Named Export): usa il Destructuring con il Rest Parameter (...)
export function getContactsString(studentObject) {
    // Estraiamo 'contacts' e raccogliamo tutto il resto dentro 'rest' usando i tre puntini
    const { contacts, ...rest } = studentObject;
    
    // Uniamo gli elementi dell'array in una stringa separata da virgole
    return contacts.join(", ");
}
