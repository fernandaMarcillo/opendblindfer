const STORAGE_KEY = "openblind_idcard";

export interface IDCardData {
  nombre: string;
  apellido: string;
  telefono: string;
  grupoSanguineo: string;
  emergenciaNombre: string;
  emergenciaTelefono: string;
  infoMedica: string;
  activa: boolean;
}

export function getIDCard(): IDCardData | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function saveIDCard(data: IDCardData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function deactivateIDCard() {
  const card = getIDCard();
  if (!card) return;

  saveIDCard({ ...card, activa: false });
}