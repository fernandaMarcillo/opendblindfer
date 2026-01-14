import { useState } from "react";
import { useVoice } from "../../shared/contexts/VoiceContext";

export default function UserProfile() {
  const { speak } = useVoice();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const save = () => {
    if (!name || !email || !phone) {
      speak("Por favor completa todos los campos");
      return;
    }

    speak("Perfil guardado correctamente");
  };

  const cancel = () => {
    setName("");
    setEmail("");
    setPhone("");
    speak("Formulario cancelado");
  };

  return (
    <section className="profile-container">
      <h2 className="profile-title">Crear Perfil</h2>

      <label className="profile-label">
        Nombre Completo
        <input
          className="profile-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="profile-label">
        Correo Electrónico
        <input
          className="profile-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label className="profile-label">
        Teléfono
        <input
          className="profile-input"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </label>

      <div className="profile-actions">
        <button className="btn-save" onClick={save}>
          💾 Guardar
        </button>

        <button className="btn-cancel" onClick={cancel}>
          ✖ Cancelar
        </button>
      </div>
    </section>
  );
}
