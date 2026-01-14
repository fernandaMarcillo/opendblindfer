import { FaMicrophone } from "react-icons/fa";
import { useVoice } from "../../shared/contexts/VoiceContext";

export default function Home() {
  const { speak } = useVoice();

  return (
    <section className="home">
      <h2>Bienvenido a Open Blind</h2>

      <p>
        Puedes usar los botones inferiores o decir un
        comando de voz.
      </p>

      <button
        className="voice-button"
        onClick={() =>
          speak(
            "Di guía, ubicación, emergencia, perfil o ajustes"
          )
        }
      >
        <FaMicrophone style={{ marginRight: 10 }} />
        Comandos de voz
      </button>
    </section>
  );
}
