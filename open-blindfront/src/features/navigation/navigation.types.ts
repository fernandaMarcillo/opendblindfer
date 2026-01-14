/* =========================================================
   TIPOS DEL MÓDULO DE NAVEGACIÓN
   ========================================================= */

/* Coordenadas internas (NO se muestran al usuario) */
export interface Coordinates {
  lat: number;
  lon: number;
}

/* Paso de navegación */
export interface RouteStep {
  instruction: string;   // texto: “Gire a la derecha en…”
  distance: number;      // metros
  duration: number;      // segundos
}

/* Resultado completo de una ruta */
export interface RouteResult {
  distance: number;      // metros totales
  duration: number;      // segundos totales
  steps: RouteStep[];    // pasos uno a uno
  geometry: {
    coordinates: number[][];
  };
}

/* Estado de navegación activa */
export interface ActiveNavigation {
  destinationText: string;
  from: Coordinates;
  to: Coordinates;
  route: RouteResult;
  currentStepIndex: number;
}
