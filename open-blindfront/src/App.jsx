import { Outlet, useNavigate } from "react-router-dom";
import { FaHome, FaMoon, FaSun,FaMapMarkedAlt  } from "react-icons/fa";
import { useEffect, useState } from "react";

import "./App.css";

export default function App() {
  const navigate = useNavigate();

  /* ======================
     THEME
  ====================== */
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  };

  /* ======================
     LOADER (RECARGA)
  ====================== */
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="app-loader">
        <div className="loader-content">
         <div className="loader-logo">
  <FaMapMarkedAlt />
</div>

          <h1>OPENBLIND</h1>
          <p>Cargando entorno...</p>
        </div>
      </div>
    );
  }

  /* ======================
     APP NORMAL
  ====================== */
  return (
    <div className="app-wrapper">
      <div className="phone-frame">
        <main className="app-main">
          <Outlet />
        </main>

        {/* BOTÓN HOME */}
        <button
          className="fab fab-home"
          onClick={() => navigate("/")}
          aria-label="Inicio"
        >
          <FaHome />
        </button>

        {/* BOTÓN TEMA */}
        <button
          className="fab fab-theme"
          onClick={toggleTheme}
          aria-label="Cambiar tema"
        >
          {dark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </div>
  );
}
