import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBars, FaUniversalAccess } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="app-header">
        <button
          className="hamburger"
          aria-label="Abrir menú"
          onClick={() => setOpen(true)}
        >
          <FaBars />
        </button>

        <span className="header-title">
          <FaUniversalAccess className="header-icon" />
          Open Blind
        </span>
      </header>

      {open && (
        <div className="menu-overlay" onClick={() => setOpen(false)}>
        <nav
  className="side-menu"
  onClick={(e) => e.stopPropagation()}
>
  {/* Perfil */}
  <button onClick={() => navigate("/user")}>
    Perfil
  </button>

  {/* Preferencias */}
  <button onClick={() => navigate("/preferences")}>
    Ajustes
  </button>

  {/* Localización */}
 

  {/* Lugares favoritos */}
  <button onClick={() => navigate("/places")}>
    Favoritos
  </button>

  {/* Contactos de emergencia */}
  <button onClick={() => navigate("/emergency-contacts")}>
    Emergencia
  </button>

  {/* Navegación / Guía */}
  <button onClick={() => navigate("/tracking")}>
  Tracking
</button>

  {/* Historial de navegación */}
  <button onClick={() => navigate("/navigation-history")}>
    Rutas
  </button>

  {/* Credencial */}
  <button onClick={() => navigate("/identification-card")}>
    Credencial
  </button>

  <button
    className="close"
    onClick={() => setOpen(false)}
  >
    Cerrar
  </button>
  

</nav>


        </div>
      )}
    </>
  );
}
