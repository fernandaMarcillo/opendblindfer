import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  saveNavigationRoute,
} from "../navigation-history/history.service";

/* ======================
   TYPES
====================== */

interface NavigationState {
  destination: string;
  distance?: string;
  time?: string;
}

interface RecentRoute {
  destination: string;
  distance: string;
  time: string;
  date: string;
}

/* ======================
   STORAGE
====================== */

const RECENT_ROUTES_KEY = "openblind_recent_routes";

export default function NavigationActive() {
  const navigate = useNavigate();
  const location = useLocation();
  const { speak, listen } = useVoice();

  const state = location.state as NavigationState | null;

  const [destination, setDestination] = useState(state?.destination || "");
  const [distance] = useState(state?.distance || "18,8 km");
  const [time] = useState(state?.time || "21 min");
  const [speaking, setSpeaking] = useState(false);

  const alreadySaved = useRef(false);

  /* ======================
     VALIDACIÓN
  ====================== */
  useEffect(() => {
    if (!destination) {
      navigate("/navigation");
    }
  }, [destination, navigate]);

  /* ======================
     GUARDAR RUTA (LOCAL + HISTORIAL)
  ====================== */
  useEffect(() => {
    if (!destination || alreadySaved.current) return;

    alreadySaved.current = true;

    /* ---------- LOCAL ---------- */
    const saved = localStorage.getItem(RECENT_ROUTES_KEY);
    const routes: RecentRoute[] = saved ? JSON.parse(saved) : [];

    const newRoute: RecentRoute = {
      destination,
      distance,
      time,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      RECENT_ROUTES_KEY,
      JSON.stringify([newRoute, ...routes].slice(0, 10))
    );

    /* ---------- HISTORIAL ---------- */
    saveNavigationRoute({
      id: crypto.randomUUID(),
      destino: destination,
      origen: "Ubicación actual",
      fecha: new Date().toLocaleDateString(),
      hora: new Date().toLocaleTimeString(),
      favorita: false,
      nota: "",
    });
  }, [destination, distance, time]);

  /* ======================
     COMANDO DE VOZ (DESTINO)
  ====================== */
  const voiceCommand = () => {
    speak("Diga el destino");

    listen((text) => {
      setDestination(text);
      alreadySaved.current = false;
      speak(`Destino detectado: ${text}`);
    });
  };

  /* ======================
     ESCUCHAR RUTA
  ====================== */
  const speakRoute = () => {
    setSpeaking(true);

    speak(
      `Ruta hacia ${destination}. 
       Distancia aproximada ${distance}. 
       Tiempo estimado ${time}.`
    );

    setTimeout(() => setSpeaking(false), 3000);
  };

  /* ======================
     ACCIONES
  ====================== */

  const recalculate = () => {
    speak("Recalculando ruta");
    alreadySaved.current = false;
  };

  const stop = () => {
    speak("Navegación detenida");
    navigate("/home");
  };

  return (
    <div className="navigation-active">
      <div className="nav-card">

        <h2>⏱ Navegación activa</h2>

        {/* DESTINO */}
        <p className="nav-destination">
          📍 {destination}
        </p>

        {/* MÉTRICAS */}
        <div className="nav-metrics">
          <div>Distancia {distance}</div>
          <div>Tiempo {time}</div>
        </div>

        {/* MAPA */}
        <div className="nav-map-card">
          <h3>🗺 Mapa de navegación</h3>

          <iframe
            title="Mapa de navegación"
            width="100%"
            height="280"
            style={{ border: 0, borderRadius: "16px" }}
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              destination
            )}&z=17&output=embed`}
          />
        </div>

        {/* VOZ */}
        <div className="nav-actions">
          <button className="btn-voice" onClick={voiceCommand}>
            🎤 Decir destino
          </button>

          <button className="btn-voice" onClick={speakRoute}>
            🔊 Escuchar ruta
          </button>
        </div>

        {/* CONTROLES */}
        <div className="nav-actions">
          <button className="btn-next" onClick={recalculate}>
            🔁 Recalcular
          </button>

          <button className="btn-stop" onClick={stop}>
            ⛔ Detener
          </button>
        </div>

        {speaking && (
          <p style={{ marginTop: 8, opacity: 0.8 }}>
            🔊 Reproduciendo indicaciones…
          </p>
        )}

      </div>
    </div>
  );
}