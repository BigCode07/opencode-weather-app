import { getCities, getDefaultCity, removeCity } from "../storage/citiesStorage";
import { ask } from "../presentation/input";
import { printCityList, printSuccess, printError } from "../presentation/output";

export async function removeCityFlow(): Promise<void> {
  const cities = await getCities();
  const defaultName = await getDefaultCity();
  if (cities.length === 0) {
    printError("No hay ciudades guardadas.");
    return;
  }
  printCityList(cities, defaultName);
  const idx = parseInt(await ask("  Número de la ciudad a eliminar: "), 10);
  if (isNaN(idx) || idx < 1 || idx > cities.length) {
    printError("Opción inválida.");
    return;
  }
  const target = cities[idx - 1]!;
  const removed = await removeCity(target.name);
  if (removed) {
    printSuccess(`${target.name} eliminada.`);
  }
}
