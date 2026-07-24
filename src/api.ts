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

interface WeatherCurrent {
  temperature_2m: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
  weather_code: number;
}

interface WeatherDaily {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
}

interface WeatherResponse {
  current: WeatherCurrent;
  daily?: WeatherDaily;
}

export interface CityCoords {
  name: string;
  lat: number;
  lon: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

export interface ForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  weatherCode: number;
  precipitationProbability: number;
}

export interface ForecastData {
  daily: ForecastDay[];
}

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const weatherDescriptions: Record<number, string> = {
  0: "Despejado",
  1: "Principalmente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna moderada",
  55: "Llovizna intensa",
  61: "Lluvia ligera",
  63: "Lluvia moderada",
  65: "Lluvia intensa",
  71: "Nevada ligera",
  73: "Nevada moderada",
  75: "Nevada intensa",
  80: "Chubascos ligeros",
  81: "Chubascos moderados",
  82: "Chubascos intensos",
  95: "Tormenta",
  96: "Tormenta con granizo",
  99: "Tormenta con granizo intenso",
};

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

export async function fetchWeather(
  lat: number,
  lon: number,
  unit: "celsius" | "fahrenheit"
): Promise<WeatherData> {
  const url = `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&temperature_unit=${unit}`;
  const res = await fetch(url);
  const data = (await res.json()) as WeatherResponse;

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    weatherCode: data.current.weather_code,
  };
}

export async function fetchForecast(
  lat: number,
  lon: number,
  unit: "celsius" | "fahrenheit"
): Promise<ForecastData> {
  const url =
    `${WEATHER_URL}?latitude=${lat}&longitude=${lon}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&forecast_days=7&timezone=auto&temperature_unit=${unit}`;
  const res = await fetch(url);
  const data = (await res.json()) as WeatherResponse;

  if (!data.daily) {
    throw new Error("Respuesta sin bloque daily");
  }

  const d = data.daily;
  const days: ForecastDay[] = d.time.map((date, i) => ({
    date,
    tempMax: d.temperature_2m_max[i]!,
    tempMin: d.temperature_2m_min[i]!,
    weatherCode: d.weather_code[i]!,
    precipitationProbability: d.precipitation_probability_max[i]!,
  }));

  return { daily: days };
}

export function getWeatherDescription(code: number): string {
  return weatherDescriptions[code] ?? `Código ${code}`;
}
