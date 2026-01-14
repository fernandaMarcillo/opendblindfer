const STORAGE_KEY = "openblind_tracking";

export interface TrackingRecord {
  id: string;
  direccion: string;
  fecha: string;
}

/* ======================
   OBTENER HISTORIAL
====================== */
export function getTracking(): TrackingRecord[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/* ======================
   GUARDAR UBICACIÓN
====================== */
export function saveTracking(direccion: string) {
  const tracking = getTracking();

  tracking.unshift({
    id: crypto.randomUUID(),
    direccion,
    fecha: new Date().toLocaleString(),
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tracking.slice(0, 5)));
}

/* ======================
   ELIMINAR
====================== */
export function deleteTracking(id: string) {
  const tracking = getTracking().filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tracking));
}