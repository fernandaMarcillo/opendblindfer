const STORAGE_KEY = "openblind_places";

export type PlaceType =
  | "Casa"
  | "Trabajo"
  | "Parada Segura"
  | "Destino Frecuente";

export interface Place {
  id: string;
  name: string;
  address: string;
  type: PlaceType;
  description?: string;
  createdAt: string;
}

/* READ */
export function getPlaces(): Place[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/* CREATE / UPDATE */
export function savePlace(place: Place) {
  const places = getPlaces();
  const index = places.findIndex(p => p.id === place.id);

  if (index >= 0) {
    places[index] = place; // editar
  } else {
    places.push(place); // crear
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
}

/* DELETE */
export function deletePlace(id: string) {
  const places = getPlaces().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
}
