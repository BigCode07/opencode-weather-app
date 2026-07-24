import type { CityCoords } from "../types/City";

interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCity(name: string): Promise<CityCoords | null> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=1&language=es&format=json`;
  const res = await fetch(url);
  const data = (await res.json()) as GeocodingResponse;

  if (!data.results || data.results.length === 0) {
    return null;
  }

  const r = data.results[0]!;
  return { name: r.name, lat: r.latitude, lon: r.longitude };
}
