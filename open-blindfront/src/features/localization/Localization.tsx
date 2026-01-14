import { useEffect, useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  getCurrentLocalization,
  saveLocalization,
  getSavedLocalization,
  deleteLocalization
} from "./localization.service";
import { Localization } from "./localization.types";

export default function LocalizationModule() {
  const { speak } = useVoice();
  const [location, setLocation] = useState<Localization | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = getSavedLocalization();
    if (saved) {
      setLocation(saved);
      speak("Ubicación guardada cargada");
    } else {
      speak("No hay una ubicación guardada");
    }
  }, []);

  const getLocation = async () => {
    setLoading(true);
    try {
      const loc = await getCurrentLocalization();
      setLocation(loc);
      saveLocalization(loc);
      speak(
        `Ubicación guardada. Latitud ${loc.latitude.toFixed(4)}, 
         longitud ${loc.longitude.toFixed(4)}`
      );
    } catch {
      speak("No se pudo obtener la ubicación");
    } finally {
      setLoading(false);
    }
  };

  const remove = () => {
    deleteLocalization();
    setLocation(null);
    speak("Ubicación eliminada");
  };

  return (
    <section>
      <h2>Localización</h2>

      {location ? (
        <div>
          <p>Latitud: {location.latitude}</p>
          <p>Longitud: {location.longitude}</p>
        </div>
      ) : (
        <p>No hay ubicación guardada</p>
      )}

      <button onClick={getLocation} disabled={loading}>
        {loading ? "Obteniendo..." : "Obtener ubicación"}
      </button>

      {location && (
        <button onClick={remove}>
          Borrar ubicación
        </button>
      )}
    </section>
  );
}
