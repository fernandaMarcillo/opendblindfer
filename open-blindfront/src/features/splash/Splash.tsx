import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => navigate("/home"), 2000);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="splash-card">
        <h1>Open Blind</h1>
        <p>Accesibilidad sin límites</p>
      </div>
    </div>
  );
}
