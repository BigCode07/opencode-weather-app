import { fetchWeather } from "../api/weather";
import { getDefaultCoords, getCities } from "../storage/citiesStorage";
import { getUnit } from "../storage/settingsStorage";
import { printWeather, printError } from "../presentation/output";

export async function weatherDefault(): Promise<void> {
  const coords = await getDefaultCoords();
  if (!coords) {
    printError("No hay ciudad default configurada.");
    return;
  }
  const unit = await getUnit();
  const data = await fetchWeather(coords.lat, coords.lon, unit);
  await printWeather(coords.name, data, unit);
}

export async function weatherAll(): Promise<void> {
  const cities = await getCities();
  const unit = await getUnit();
  if (cities.length === 0) {
    printError("No hay ciudades guardadas.");
    return;
  }
  for (const city of cities) {
    try {
      const data = await fetchWeather(city.lat, city.lon, unit);
      await printWeather(city.name, data, unit);
    } catch {
      printError(`No se pudo obtener el clima de ${city.name}`);
    }
  }
}
