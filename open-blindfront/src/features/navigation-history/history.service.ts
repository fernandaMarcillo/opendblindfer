export interface NavigationHistoryItem {
  id: string;
  destino: string;
  origen: string;
  fecha: string;
  hora: string;
  nota?: string;
  favorita: boolean;
}

const KEY = "navigation-history";

export function getNavigationHistory(): NavigationHistoryItem[] {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveNavigationRoute(route: NavigationHistoryItem) {
  const data = getNavigationHistory();
  localStorage.setItem(KEY, JSON.stringify([route, ...data]));
}

export function deleteNavigationRoute(id: string) {
  const data = getNavigationHistory().filter(r => r.id !== id);
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function toggleFavoriteRoute(id: string) {
  const data = getNavigationHistory().map(r =>
    r.id === id ? { ...r, favorita: !r.favorita } : r
  );
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function addRouteNote(id: string, nota: string) {
  const data = getNavigationHistory().map(r =>
    r.id === id ? { ...r, nota } : r
  );
  localStorage.setItem(KEY, JSON.stringify(data));
}