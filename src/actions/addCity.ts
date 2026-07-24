import { searchCity } from "../api/geocoding";
import { addCity } from "../storage/citiesStorage";
import { ask } from "../presentation/input";
import { printSuccess, printError, printInfo } from "../presentation/output";

export async function addCityFlow(): Promise<void> {
  const name = await ask("Nombre de la ciudad: ");
  if (!name) {
    printError("Nombre vacío.");
    return;
  }
  printInfo("Buscando ciudad...");
  const coords = await searchCity(name);
  if (!coords) {
    printError("Ciudad no encontrada.");
    return;
  }
  const added = await addCity(coords);
  if (!added) {
    printError("La ciudad ya está en la lista.");
    return;
  }
  printSuccess(`${coords.name} agregada.`);
}
