import type { WeatherData, ForecastData, ForecastDay } from "../types/Weather";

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

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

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
