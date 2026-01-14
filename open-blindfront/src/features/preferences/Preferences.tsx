import { useEffect, useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  getPreferences,
  savePreferences,
  clearPreferences,
  PreferencesData,
  ThemeMode
} from "./preferences.service";

export default function Preferences() {
  const { speak } = useVoice();

  const saved = getPreferences();

  const [language, setLanguage] = useState<string>(
    saved?.language ?? "es"
  );
  const [voiceRate, setVoiceRate] = useState<number>(
    saved?.voiceRate ?? 1
  );
  const [voiceVolume, setVoiceVolume] = useState<number>(
    saved?.voiceVolume ?? 0.7
  );
  const [theme, setTheme] = useState<ThemeMode>(
    saved?.theme ?? "light"
  );
  const [vibration, setVibration] = useState<boolean>(true);
  const [detail, setDetail] = useState<"basic" | "detailed" | "very">(
    "detailed"
  );

  /* Aplicar tema al cargar */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const save = () => {
    const prefs: PreferencesData = {
      language,
      voiceRate,
      voiceVolume,
      theme
    };

    savePreferences(prefs);
    speak("Ajustes guardados");
  };

  const reset = () => {
    clearPreferences();

    setLanguage("es");
    setVoiceRate(1);
    setVoiceVolume(0.7);
    setTheme("light");
    setVibration(true);
    setDetail("basic");

    document.documentElement.setAttribute("data-theme", "light");
    speak("Ajustes restaurados por defecto");
  };

  return (
    <section className="preferences-container">
      {/* IDIOMA */}
      <div className="pref-card">
        <h3>🌐 Idioma</h3>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="es">Español</option>
          <option value="en">Inglés</option>
        </select>
      </div>

      {/* VELOCIDAD DE VOZ */}
      <div className="pref-card">
        <h3>🔊 Velocidad de Voz</h3>
        <input
          type="range"
          min={0.5}
          max={2}
          step={0.1}
          value={voiceRate}
          onChange={(e) => setVoiceRate(Number(e.target.value))}
        />
        <div className="range-labels">
          <span>Lenta (0.5x)</span>
          <strong>{voiceRate.toFixed(1)}x</strong>
          <span>Rápida (2x)</span>
        </div>
      </div>

      {/* VOLUMEN */}
      <div className="pref-card">
        <h3>🔊 Volumen</h3>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={voiceVolume}
          onChange={(e) => setVoiceVolume(Number(e.target.value))}
        />
        <div className="range-labels">
          <span>0%</span>
          <strong>{Math.round(voiceVolume * 100)}%</strong>
          <span>100%</span>
        </div>
      </div>

      {/* VIBRACIÓN */}
      <div className="pref-card toggle">
        <h3>📳 Vibración</h3>
        <label className="switch">
          <input
            type="checkbox"
            checked={vibration}
            onChange={() => setVibration(!vibration)}
          />
          <span className="slider" />
        </label>
      </div>

      {/* MODO CLARO / OSCURO */}
      <div className="pref-card toggle">
        <h3>🌙 Modo Oscuro</h3>
        <label className="switch">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          />
          <span className="slider" />
        </label>
      </div>

      {/* NIVEL DE DETALLE */}
      <div className="pref-card">
        <h3>⚙️ Nivel de Detalle</h3>
        <div className="detail-options">
          <button
            className={detail === "basic" ? "active" : ""}
            onClick={() => setDetail("basic")}
          >
            Básico
          </button>
          <button
            className={detail === "detailed" ? "active" : ""}
            onClick={() => setDetail("detailed")}
          >
            Detallado
          </button>
          <button
            className={detail === "very" ? "active" : ""}
            onClick={() => setDetail("very")}
          >
            Muy Detallado
          </button>
        </div>
      </div>

      {/* RESET */}
      <button className="reset-btn" onClick={reset}>
        🔄 Restaurar por defecto
      </button>
    </section>
  );
}
