import { useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  getContacts,
  addContact,
  deleteContact,
  EmergencyContact
} from "./contacts.services";

export default function EmergencyContacts() {
  const { speak } = useVoice();

  const [contacts, setContacts] = useState<EmergencyContact[]>(getContacts());
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<EmergencyContact | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("Familiar");

  const refresh = () => setContacts(getContacts());

  const callContact = (phone: string) => {
    window.location.href = `tel:${phone}`;
    speak(`Llamando a ${phone}`);
  };

  const save = () => {
    if (!name || !phone) {
      speak("Completa el nombre y teléfono");
      return;
    }

    const contact: EmergencyContact = {
      id: editing?.id ?? crypto.randomUUID(),
      name,
      phone,
      relation,
      createdAt:
        editing?.createdAt ?? new Date().toLocaleDateString()
    };

    addContact(contact);

    speak(editing ? "Contacto actualizado" : "Contacto agregado");

    setCreating(false);
    setEditing(null);
    setName("");
    setPhone("");
    setRelation("Familiar");
    refresh();
  };

  /* =============================
     FORMULARIO
  ============================== */
  if (creating) {
    return (
      <div className="emergency-container">
        <h2>Nuevo Contacto de Emergencia</h2>

        <input
          className="emergency-input"
          placeholder="Nombre completo"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="emergency-input"
          placeholder="Teléfono"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />

        <p className="emergency-label">Parentesco</p>
        <div className="emergency-relations">
          {["Familiar", "Amigo", "Cuidador", "Médico", "Otro"].map(r => (
            <button
              key={r}
              className={relation === r ? "relation active" : "relation"}
              onClick={() => setRelation(r)}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="emergency-actions">
          <button className="btn-save" onClick={save}>
            Guardar
          </button>
          <button
            className="btn-cancel"
            onClick={() => {
              setCreating(false);
              setEditing(null);
            }}
          >
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  /* =============================
     LISTADO
  ============================== */
  return (
    <div className="emergency-container">

      {/* 911 */}
      <div
        className="emergency-911"
        onClick={() => {
          window.location.href = "tel:911";
          speak("Llamando a emergencia 911");
        }}
      >
        📞 EMERGENCIA 911
      </div>

      {/* Agregar */}
      <button
        className="add-emergency-btn"
        onClick={() => setCreating(true)}
      >
        ➕ Agregar Contacto
      </button>

      {/* Estado vacío */}
      {contacts.length === 0 && (
        <div className="emergency-empty">
          No hay contactos de emergencia
        </div>
      )}

      {/* Lista */}
      {contacts.map(c => (
        <div key={c.id} className="emergency-card">
          <h3>{c.name}</h3>
          <p>📞 {c.phone}</p>
          <p>👤 {c.relation}</p>
          <small>Agregado: {c.createdAt}</small>

          <div className="emergency-card-actions">
            <button
              className="btn-call"
              onClick={() => callContact(c.phone)}
            >
              📞 Llamar
            </button>

            <button
              className="btn-edit"
              onClick={() => {
                setEditing(c);
                setCreating(true);
                setName(c.name);
                setPhone(c.phone);
                setRelation(c.relation);
              }}
            >
              ✏️ Editar
            </button>

            <button
              className="btn-delete"
              onClick={() => {
                deleteContact(c.id);
                speak("Contacto eliminado");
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
