import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";

/* =======================
   FEATURES
======================= */

// Splash
import Splash from "./features/splash/Splash";

// 🔥 DASHBOARD (nuevo home)
import Dashboard from "./features/dashboard/Dashboard";

// Perfil y preferencias
import UserProfile from "./features/user/UserProfile";
import Preferences from "./features/preferences/Preferences";

// Localización
import LocalizationModule from "./features/localization/Localization";

// Lugares favoritos
import Places from "./features/places/PlacesList";

// Contactos de emergencia
import EmergencyContacts from "./features/emergency-contacts/EmergencyContacts";

// Navegación
import Navigation from "./features/navigation/NavigationActive";

// Historial
import NavigationHistory from "./features/navigation-history/History";

// Credencial y tracking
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
import "./App.css";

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

          {/* Splash (opcional) */}
          <Route path="/splash" element={<Splash />} />

          {/* App = contenedor tipo móvil */}
          <Route element={<App />}>

            {/* 🔥 DASHBOARD como HOME */}
            <Route path="/" element={<Dashboard />} />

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

            {/* Tracking */}
            <Route path="/tracking" element={<Tracking />} />

          </Route>

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </VoiceProvider>
    </BrowserRouter>
  </React.StrictMode>
);
