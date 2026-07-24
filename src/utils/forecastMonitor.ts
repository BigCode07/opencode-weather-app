import { fetchForecast } from "../api/weather";
import { getDefaultCoords } from "../storage/citiesStorage";
import { getUnit } from "../storage/settingsStorage";
import type { ForecastData } from "../types/Weather";

export interface ForecastNotification {
  cityName: string;
  timestamp: Date;
}

let intervalId: ReturnType<typeof setInterval> | null = null;
let lastForecast: ForecastData | null = null;
let lastCityName: string | null = null;
const pendingNotifications: ForecastNotification[] = [];

function forecastsEqual(a: ForecastData, b: ForecastData): boolean {
  if (a.daily.length !== b.daily.length) return false;
  for (let i = 0; i < a.daily.length; i++) {
    const da = a.daily[i]!;
    const db = b.daily[i]!;
    if (
      da.date !== db.date ||
      da.tempMax !== db.tempMax ||
      da.tempMin !== db.tempMin ||
      da.weatherCode !== db.weatherCode ||
      da.precipitationProbability !== db.precipitationProbability
    ) {
      return false;
    }
  }
  return true;
}

async function checkForecast(): Promise<void> {
  const coords = await getDefaultCoords();
  if (!coords) return;

  const unit = await getUnit();
  try {
    const data = await fetchForecast(coords.lat, coords.lon, unit);
    if (lastForecast && lastCityName === coords.name) {
      if (!forecastsEqual(lastForecast, data)) {
        pendingNotifications.push({ cityName: coords.name, timestamp: new Date() });
      }
    }
    lastForecast = data;
    lastCityName = coords.name;
  } catch {
    // Silenciar errores de red en background
  }
}

export function startForecastMonitor(): void {
  if (intervalId) return;
  void checkForecast();
  intervalId = setInterval(() => {
    void checkForecast();
  }, 60000);
}

export function stopForecastMonitor(): void {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  lastForecast = null;
  lastCityName = null;
  pendingNotifications.length = 0;
}

export function consumeNotifications(): ForecastNotification[] {
  const notes = [...pendingNotifications];
  pendingNotifications.length = 0;
  return notes;
}
