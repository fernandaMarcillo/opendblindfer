/* =========================================================
   TYPES
   ========================================================= */

export interface RouteStep {
  instruction: string;
  distance: number; // metros
  duration: number; // segundos
}

export interface RouteResult {
  distance: number; // metros
  duration: number; // segundos
  steps: RouteStep[];
  geometry: any; // para el mapa (polyline)
}

/* =========================================================
   GEOCODING – DIRECCIÓN REAL (NOMINATIM)
   ========================================================= */

export async function geocodeAddress(address: string) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    address
  )}`;

  const res = await fetch(url, {
    headers: {
      "Accept": "application/json"
    }
  });

  const data = await res.json();

  if (!data || data.length === 0) {
    throw new Error("No se encontró la dirección");
  }

  return {
    lat: parseFloat(data[0].lat),
    lon: parseFloat(data[0].lon),
    displayName: data[0].display_name
  };
}

/* =========================================================
   RUTA REAL A PIE – OSRM
   ========================================================= */

export async function getWalkingRoute(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number }
): Promise<RouteResult> {
  const url = `https://router.project-osrm.org/route/v1/foot/${from.lon},${from.lat};${to.lon},${to.lat}?steps=true&geometries=geojson`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.routes || data.routes.length === 0) {
    throw new Error("No se pudo calcular la ruta");
  }

  const route = data.routes[0];
  const leg = route.legs[0];

  const steps: RouteStep[] = leg.steps.map((s: any) => ({
    instruction: s.maneuver.instruction,
    distance: s.distance,
    duration: s.duration
  }));

  return {
    distance: route.distance,
    duration: route.duration,
    steps,
    geometry: route.geometry
  };
}

/* =========================================================
   UBICACIÓN ACTUAL
   ========================================================= */

export function getCurrentLocation(): Promise<{ lat: number; lon: number }> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      pos => {
        resolve({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude
        });
      },
      err => reject(err),
      {
        enableHighAccuracy: true
      }
    );
  });
}
