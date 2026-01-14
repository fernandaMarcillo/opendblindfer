import { Localization } from "./localization.types";

const KEY = "openblind_localization";

export function getCurrentLocalization(): Promise<Localization> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocalización no soportada");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          id: crypto.randomUUID(),
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          createdAt: Date.now()
        });
      },
      () => reject("No se pudo obtener la ubicación")
    );
  });
}

export function saveLocalization(loc: Localization) {
  localStorage.setItem(KEY, JSON.stringify(loc));
}

export function getSavedLocalization(): Localization | null {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
}

export function deleteLocalization() {
  localStorage.removeItem(KEY);
}
