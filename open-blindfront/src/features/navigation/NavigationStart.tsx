import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useVoice } from "../../shared/contexts/VoiceContext";

export default function NavigationStart() {
  const navigate = useNavigate();
  const { speak, listen } = useVoice();

  const [destination, setDestination] = useState("");
  const [listening, setListening] = useState(false);

  /* ===== VOZ ===== */
  const startVoice = () => {
    setListening(true);
    speak("Diga el destino después del sonido");

    listen((text: string) => {
      setListening(false);
      setDestination(text);
      speak(`Destino reconocido: ${text}`);
    });
  };

  /* ===== INICIAR NAVEGACIÓN ===== */
  const startNavigation = () => {
    if (!destination.trim()) {
      speak("Por favor indique un destino");
      return;
    }

    speak(`Iniciando navegación hacia ${destination}`);

    navigate("/navigation-active", {
      state: { destination }
    });
  };

  return (
    <div className="navigation-start">
      <h2>Iniciar Navegación Guiada</h2>

      <label className="nav-label">
        Ingresar destino
      </label>

      <input
        className="nav-input"
        placeholder="Dirección o lugar"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <button
        className="voice-button"
        onClick={startVoice}
        disabled={listening}
      >
        🎤 {listening ? "Escuchando..." : "Decir destino por voz"}
      </button>

      <button
        className="start-nav-btn"
        onClick={startNavigation}
      >
        ▶️ Iniciar navegación
      </button>
    </div>
  );
}