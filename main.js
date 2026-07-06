// Importiamo l'oggetto di default
import student from './student.js';

// Importiamo le funzioni con nome
import { addContacts, getContactsString } from './utils.js';

// Definiamo la lista di nomi da inserire nei contatti
const namesList = ["Luca", "Anna", "Giuseppe"];

// 1. Lanciamo la prima funzione per associare i contatti allo studente
const updatedStudent = addContacts(student, namesList);

// 2. Lanciamo la seconda funzione per trasformare i contatti in stringa
const contactsStringResult = getContactsString(updatedStudent);

// 3. Stampiamo i risultati finali in console
console.log("Oggetto Studente Aggiornato:", updatedStudent);
console.log("Stringa Finale dei Contatti:", contactsStringResult);
