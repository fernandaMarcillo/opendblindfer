import { useEffect, useState } from "react";
import {
  getNavigationHistory,
  deleteNavigationRoute,
  toggleFavoriteRoute,
  addRouteNote,
  NavigationHistoryItem,
} from "./history.service";

export default function NavigationHistory() {
  const [routes, setRoutes] = useState<NavigationHistoryItem[]>([]);
  const [showFavs, setShowFavs] = useState(false);

  useEffect(() => {
    setRoutes(getNavigationHistory());
  }, []);

  const visibles = showFavs
    ? routes.filter(r => r.favorita)
    : routes;

  return (
    <div className="bg-app-dark min-h-screen pb-24">

      <header className="openblind-header-clean">
        <h1>Historial de Rutas</h1>
      </header>

      {/* RESUMEN */}
      <div className="stats-row">
        <div className="stat-card blue">
          <p>Total de rutas</p>
          <strong>{routes.length}</strong>
        </div>

        <div className="stat-card yellow">
          <p>Favoritas</p>
          <strong>{routes.filter(r => r.favorita).length}</strong>
        </div>
      </div>

      {/* FILTRO */}
      <div className="filter-row">
        <button
          className={`btn-filter ${!showFavs ? "active" : ""}`}
          onClick={() => setShowFavs(false)}
        >
          Todas
        </button>

        <button
          className={`btn-filter ${showFavs ? "active" : ""}`}
          onClick={() => setShowFavs(true)}
        >
          ⭐ Favoritas
        </button>
      </div>

      {/* LISTA */}
      {visibles.map(route => (
        <div key={route.id} className="route-card">

          <div className="route-header">
            <h3>📍 {route.destino}</h3>
            <button
              className="btn-star"
              onClick={() => {
                toggleFavoriteRoute(route.id);
                setRoutes(getNavigationHistory());
              }}
            >
              {route.favorita ? "⭐" : "☆"}
            </button>
          </div>

          <p className="route-origin">Desde {route.origen}</p>

          <div className="route-meta">
            📅 {route.fecha} ⏰ {route.hora}
          </div>

          {route.nota && (
            <div className="route-note">
              📝 {route.nota}
            </div>
          )}

          <div className="route-actions">
            <button className="btn-green">
              🔁 Repetir
            </button>

            <button
              className="btn-blue"
              onClick={() => {
                const nota = prompt("Agregar nota");
                if (nota) {
                  addRouteNote(route.id, nota);
                  setRoutes(getNavigationHistory());
                }
              }}
            >
              📝 Nota
            </button>

            <button
              className="btn-red"
              onClick={() => {
                deleteNavigationRoute(route.id);
                setRoutes(getNavigationHistory());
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