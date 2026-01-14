const STORAGE_KEY = "openblind_emergency_contacts";

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
  createdAt: string;
}

export function getContacts(): EmergencyContact[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function addContact(contact: EmergencyContact) {
  const contacts = getContacts();
  contacts.push(contact);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function deleteContact(id: string) {
  const contacts = getContacts().filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}
