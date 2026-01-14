import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";

/* =======================
   FEATURES
======================= */

// Splash e Inicio
import Splash from "./features/splash/Splash";
import Home from "./features/home/Home";

// Perfil y preferencias
import UserProfile from "./features/user/UserProfile";
import Preferences from "./features/preferences/Preferences";

// Localización
import LocalizationModule from "./features/localization/Localization";

// Lugares favoritos
import Places from "./features/places/PlacesList";

// Contactos de emergencia
import EmergencyContacts from "./features/emergency-contacts/EmergencyContacts";

// Navegación (ruta activa)
import Navigation from "./features/navigation/NavigationActive";

// Historial de rutas
import NavigationHistory from "./features/navigation-history/History";

// Credencial
import IdentificationCard from "./features/identification-card/IDCard";
import Tracking from "./features/tracking/Tracking";

/* =======================
   CONTEXTS
======================= */

import { VoiceProvider } from "./shared/contexts/VoiceContext";

/* =======================
   STYLES
======================= */

import "./index.css";
import "./accessibility.css";

/* =======================
   ROOT
======================= */

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("No se encontró el elemento root");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <VoiceProvider>
        <Routes>

          {/* Redirección inicial */}
          <Route path="/" element={<Navigate to="/splash" />} />

          {/* Splash */}
          <Route path="/splash" element={<Splash />} />

          {/* App con layout */}
          <Route element={<App />}>

            {/* Inicio */}
            <Route path="/home" element={<Home />} />

            {/* Perfil */}
            <Route path="/user" element={<UserProfile />} />

            {/* Preferencias */}
            <Route path="/preferences" element={<Preferences />} />

            {/* Localización */}
            <Route path="/localization" element={<LocalizationModule />} />

            {/* Favoritos */}
            <Route path="/places" element={<Places />} />

            {/* Emergencia */}
            <Route
              path="/emergency-contacts"
              element={<EmergencyContacts />}
            />

            {/* Navegación */}
            <Route path="/navigation" element={<Navigation />} />

            {/* Historial */}
            <Route
              path="/navigation-history"
              element={<NavigationHistory />}
            />

            {/* Credencial */}
            <Route
              path="/identification-card"
              element={<IdentificationCard />}
            />
            <Route path="/tracking" element={<Tracking />} />

          </Route>
        </Routes>
      </VoiceProvider>
    </BrowserRouter>
  </React.StrictMode>
);
