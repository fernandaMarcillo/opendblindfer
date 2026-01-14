import { useEffect, useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";
import {
  getIDCard,
  saveIDCard,
  deactivateIDCard,
  IDCardData,
} from "./idcard.service";

type Mode = "create" | "view" | "edit";

const emptyCard: IDCardData = {
  nombre: "",
  apellido: "",
  telefono: "",
  grupoSanguineo: "",
  emergenciaNombre: "",
  emergenciaTelefono: "",
  infoMedica: "",
  activa: true,
};

export default function IDCard() {
  const { speak } = useVoice();

  const [mode, setMode] = useState<Mode>("create");
  const [card, setCard] = useState<IDCardData>(emptyCard);
  const [form, setForm] = useState<IDCardData>(emptyCard);

  /* ======================
     CARGAR
  ====================== */
  useEffect(() => {
    const saved = getIDCard();
    if (saved) {
      setCard(saved);
      setForm(saved);
      setMode("view");
    }
  }, []);

  /* ======================
     GUARDAR
  ====================== */
  const guardar = () => {
    saveIDCard(form);
    setCard(form);
    setMode("view");
    speak("Credencial guardada");
  };

  /* ======================
     EDITAR
  ====================== */
  const editar = () => {
    setForm(card); // 👈 CLAVE: copiar datos ANTES de renderizar
    setMode("edit");
  };

  /* ======================
     CANCELAR
  ====================== */
  const cancelar = () => {
    setForm(card);
    setMode("view");
    speak("Edición cancelada");
  };

  /* ======================
     DESACTIVAR
  ====================== */
  const desactivar = () => {
    deactivateIDCard();
    setCard({ ...card, activa: false });
    speak("Credencial desactivada");
  };

  /* ======================
     FORMULARIO (CREATE / EDIT)
  ====================== */
  if (mode === "create" || mode === "edit") {
    return (
      <div className="identification-container">
        <div className="id-card">
          <h2>Credencial</h2>

          {[
            ["Nombre", "nombre"],
            ["Apellido", "apellido"],
            ["Teléfono", "telefono"],
            ["Grupo sanguíneo", "grupoSanguineo"],
          ].map(([label, key]) => (
            <div className="id-field" key={key}>
              <label>{label}</label>
              <input
                value={(form as any)[key]}
                onChange={(e) =>
                  setForm({ ...form, [key]: e.target.value })
                }
              />
            </div>
          ))}

          <div className="id-field">
            <label>Contacto de emergencia</label>
            <input
              placeholder="Nombre"
              value={form.emergenciaNombre}
              onChange={(e) =>
                setForm({ ...form, emergenciaNombre: e.target.value })
              }
            />
            <input
              placeholder="Teléfono"
              value={form.emergenciaTelefono}
              onChange={(e) =>
                setForm({
                  ...form,
                  emergenciaTelefono: e.target.value,
                })
              }
            />
          </div>

          <div className="id-field">
            <label>Información médica</label>
            <textarea
              value={form.infoMedica}
              onChange={(e) =>
                setForm({ ...form, infoMedica: e.target.value })
              }
            />
          </div>

          <div className="id-actions">
            <button className="btn-edit" onClick={guardar}>
              💾 Guardar
            </button>
            <button className="btn-cancel" onClick={cancelar}>
              ⛔ Cancelar
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ======================
     VISTA TARJETA
  ====================== */
  return (
    <div className="identification-container">
      <div className="id-card">
        <h2>
          {card.nombre} {card.apellido}
        </h2>

        <p>📞 {card.telefono}</p>
        <p>🩸 {card.grupoSanguineo}</p>
        <p>
          🚨 {card.emergenciaNombre} – {card.emergenciaTelefono}
        </p>
        <p>⚕️ {card.infoMedica}</p>

        <div className="id-actions">
          <button className="btn-edit" onClick={editar}>
            ✏️ Editar
          </button>
          <button className="btn-danger" onClick={desactivar}>
            ❌ Desactivar
          </button>
        </div>
      </div>
    </div>
  );
}