import { fetchForecast } from "../api/weather";
import { getDefaultCoords, getCities } from "../storage/citiesStorage";
import { getUnit } from "../storage/settingsStorage";
import { printForecast, printError } from "../presentation/output";

export async function forecastDefault(): Promise<void> {
  const coords = await getDefaultCoords();
  if (!coords) {
    printError("No hay ciudad default configurada.");
    return;
  }
  const unit = await getUnit();
  const data = await fetchForecast(coords.lat, coords.lon, unit);
  await printForecast(coords.name, data.daily, unit);
}

export async function forecastAll(): Promise<void> {
  const cities = await getCities();
  const unit = await getUnit();
  if (cities.length === 0) {
    printError("No hay ciudades guardadas.");
    return;
  }
  for (const city of cities) {
    try {
      const data = await fetchForecast(city.lat, city.lon, unit);
      await printForecast(city.name, data.daily, unit);
    } catch {
      printError(`No se pudo obtener el pronóstico de ${city.name}`);
    }
  }
}
