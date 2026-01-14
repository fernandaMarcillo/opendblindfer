const STORAGE_KEY = "openblind_preferences";

export type ThemeMode = "light" | "dark";

export interface PreferencesData {
  language: string;
  voiceRate: number;
  voiceVolume: number;
  theme: ThemeMode;
}

/* READ */
export function getPreferences(): PreferencesData | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? (JSON.parse(data) as PreferencesData) : null;
  } catch {
    return null;
  }
}

/* CREATE / UPDATE */
export function savePreferences(prefs: PreferencesData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

/* DELETE (RESET) */
export function clearPreferences(): void {
  localStorage.removeItem(STORAGE_KEY);
}
