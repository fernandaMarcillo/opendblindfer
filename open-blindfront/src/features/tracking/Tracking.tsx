import { useEffect, useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  getTracking,
  saveTracking,
  TrackingRecord,
} from "./tracking.service";

export default function Tracking() {
  const { speak } = useVoice();

  const [direccion, setDireccion] = useState("");
  const [tracking, setTracking] = useState<TrackingRecord[]>([]);
  const [activo, setActivo] = useState(false);

  /* ======================
     CARGAR HISTORIAL
  ====================== */
  useEffect(() => {
    setTracking(getTracking());
  }, []);

  /* ======================
     OBTENER UBICACIÓN
  ====================== */
  const obtenerUbicacion = () => {
    if (!navigator.geolocation) {
      speak("El GPS no está disponible");
      return;
    }

    speak("Obteniendo tu ubicación");
    setActivo(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
          { headers: { "Accept-Language": "es" } }
        );

        const data = await res.json();
        const direccionTexto = data.display_name;

        setDireccion(direccionTexto);
        saveTracking(direccionTexto);
        setTracking(getTracking());

        speak(`Estás en ${direccionTexto}`);
      },
      () => speak("No se pudo obtener la ubicación")
    );
  };

  /* ======================
     RE-CALCULAR
  ====================== */
  const recalcular = () => {
    speak("Recalculando ubicación");
    obtenerUbicacion();
  };

  /* ======================
     CANCELAR
  ====================== */
  const cancelar = () => {
    speak("Ubicación cancelada");
    setDireccion("");
    setActivo(false);
  };

  /* ======================
     MAPA GOOGLE
  ====================== */
  const mapUrl = direccion
    ? `https://www.google.com/maps?q=${encodeURIComponent(
        direccion
      )}&output=embed`
    : null;

  return (
    <div className="tracking-container">
      <h2>Ubicación actual</h2>

      {!activo && (
        <button className="btn-primary" onClick={obtenerUbicacion}>
          📍 Obtener ubicación
        </button>
      )}

      {direccion && (
        <div className="tracking-card">
          <p>{direccion}</p>

          <iframe
            title="Mapa"
            src={mapUrl!}
            width="100%"
            height="220"
            style={{ border: 0, borderRadius: "14px" }}
            loading="lazy"
          />

          <div className="tracking-actions">
            <button className="btn-secondary" onClick={recalcular}>
              🔄 Recalcular
            </button>

            <button className="btn-cancel" onClick={cancelar}>
              ⛔ Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="tracking-card">
        <h3>Ubicaciones recientes</h3>

        {tracking.length === 0 && <p>No hay registros</p>}

        {tracking.map((t) => (
          <div key={t.id} className="tracking-item">
            <p>{t.direccion}</p>
            <small>{t.fecha}</small>
          </div>
        ))}
      </div>
    </div>
  );
}