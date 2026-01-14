import { useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  getPlaces,
  savePlace,
  deletePlace,
  Place,
  PlaceType
} from "./places.service";

export default function PlacesList() {
  const { speak } = useVoice();

  const [places, setPlaces] = useState<Place[]>(getPlaces());
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Place | null>(null);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState<PlaceType>("Casa");
  const [description, setDescription] = useState("");

  const refresh = () => setPlaces(getPlaces());

  const save = () => {
    if (!name || !address) {
      speak("Completa el nombre y la dirección");
      return;
    }

    const place: Place = {
      id: editing?.id ?? crypto.randomUUID(),
      name,
      address,
      type,
      description,
      createdAt:
        editing?.createdAt ?? new Date().toLocaleDateString()
    };

    savePlace(place);
    speak(
      editing
        ? "Lugar actualizado"
        : `Lugar ${name} guardado`
    );

    setCreating(false);
    setEditing(null);
    setName("");
    setAddress("");
    setDescription("");
    setType("Casa");
    refresh();
  };

  /* ================= FORMULARIO ================= */
  if (creating) {
    return (
      <div className="places-container">
        <h2>Nuevo Lugar Favorito</h2>

        <input
          className="places-input"
          placeholder="Nombre del lugar"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="places-input"
          placeholder="Dirección"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />

        <div className="places-types">
          {["Casa", "Trabajo", "Parada Segura", "Destino Frecuente"].map(t => (
            <button
              key={t}
              className={type === t ? "type active" : "type"}
              onClick={() => setType(t as PlaceType)}
            >
              {t}
            </button>
          ))}
        </div>

        <textarea
          className="places-textarea"
          placeholder="Descripción (opcional)"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <div className="places-actions">
          <button className="btn-save" onClick={save}>
            Guardar
          </button>
          <button
            className="btn-cancel"
            onClick={() => setCreating(false)}
          >
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  /* ================= LISTA ================= */
  return (
    <div className="places-container">

      <button
        className="add-place-btn"
        onClick={() => setCreating(true)}
      >
        ➕ Agregar Lugar Favorito
      </button>

      {places.length === 0 && (
        <div className="places-empty">
          📍 No hay lugares favoritos guardados
        </div>
      )}

      {places.map(p => (
        <div key={p.id} className="place-card">
          <h3>{p.name}</h3>
          <p>📍 {p.address}</p>
          <small>{p.type}</small>

          <div className="place-actions">
            <button
              className="btn-edit"
              onClick={() => {
                setEditing(p);
                setCreating(true);
                setName(p.name);
                setAddress(p.address);
                setType(p.type);
                setDescription(p.description ?? "");
              }}
            >
              ✏️ Editar
            </button>

            <button
              className="btn-delete"
              onClick={() => {
                deletePlace(p.id);
                speak("Lugar eliminado");
                refresh();
              }}
            >
              🗑 Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
