import { useNavigate } from "react-router-dom";
import {
  FaRoute,
  FaMapMarkerAlt,
  FaStar,
  FaHistory,
  FaExclamationTriangle,
  FaIdCard,
  FaUser,
  FaCog,
  FaSatelliteDish,
} from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h1>
          Bienvenido <br /> Usuario
        </h1>
        <span>Selecciona una opción</span>
      </div>

      <div className="dashboard-carousel-wrapper">
        <div className="dashboard-carousel">

          <button className="dashboard-card big" onClick={() => navigate("/navigation")}>
            <FaRoute className="dashboard-icon" />
            <h2>Navegación</h2>
            <p>Guía paso a paso</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/localization")}>
            <FaMapMarkerAlt className="dashboard-icon" />
            <h2>Mi ubicación</h2>
            <p>¿Dónde estoy?</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/places")}>
            <FaStar className="dashboard-icon" />
            <h2>Favoritos</h2>
            <p>Lugares guardados</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/navigation-history")}>
            <FaHistory className="dashboard-icon" />
            <h2>Historial</h2>
            <p>Rutas anteriores</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/emergency-contacts")}>
            <FaExclamationTriangle className="dashboard-icon" />
            <h2>Emergencia</h2>
            <p>Contactos rápidos</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/identification-card")}>
            <FaIdCard className="dashboard-icon" />
            <h2>Identificación</h2>
            <p>Datos personales</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/user")}>
            <FaUser className="dashboard-icon" />
            <h2>Perfil</h2>
            <p>Información del usuario</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/preferences")}>
            <FaCog className="dashboard-icon" />
            <h2>Ajustes</h2>
            <p>Preferencias</p>
          </button>

          <button className="dashboard-card big" onClick={() => navigate("/tracking")}>
            <FaSatelliteDish className="dashboard-icon" />
            <h2>Tracking</h2>
            <p>Seguimiento en tiempo real</p>
          </button>

        </div>
      </div>
    </section>
  );
}
