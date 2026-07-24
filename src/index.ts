import {
  printHeader,
  printMenu,
  printWeather,
  printForecast,
  printCityList,
  printSuccess,
  printError,
  ask,
  pause,
  close,
} from "./ui";
import {
  searchCity,
  fetchWeather,
  fetchForecast,
  getWeatherDescription,
} from "./api";
import {
  load,
  getCities,
  getDefaultCity,
  getDefaultCoords,
  addCity,
  removeCity,
  setDefault,
  getUnit,
  toggleUnit,
} from "./storage";

async function weatherDefault(): Promise<void> {
  const coords = await getDefaultCoords();
  if (!coords) {
    printError("No hay ciudad default configurada.");
    return;
  }
  const unit = await getUnit();
  const data = await fetchWeather(coords.lat, coords.lon, unit);
  printWeather(coords.name, data, unit);
  console.log(`  ${getWeatherDescription(data.weatherCode)}`);
}

async function weatherAll(): Promise<void> {
  const cities = await getCities();
  const unit = await getUnit();
  if (cities.length === 0) {
    printError("No hay ciudades guardadas.");
    return;
  }
  for (const city of cities) {
    try {
      const data = await fetchWeather(city.lat, city.lon, unit);
      printWeather(city.name, data, unit);
      console.log(`  ${getWeatherDescription(data.weatherCode)}`);
    } catch {
      printError(`No se pudo obtener el clima de ${city.name}`);
    }
  }
}

async function forecastDefault(): Promise<void> {
  const coords = await getDefaultCoords();
  if (!coords) {
    printError("No hay ciudad default configurada.");
    return;
  }
  const unit = await getUnit();
  const data = await fetchForecast(coords.lat, coords.lon, unit);
  printForecast(coords.name, data.daily, unit);
}

async function forecastAll(): Promise<void> {
  const cities = await getCities();
  const unit = await getUnit();
  if (cities.length === 0) {
    printError("No hay ciudades guardadas.");
    return;
  }
  for (const city of cities) {
    try {
      const data = await fetchForecast(city.lat, city.lon, unit);
      printForecast(city.name, data.daily, unit);
    } catch {
      printError(`No se pudo obtener el pronóstico de ${city.name}`);
    }
  }
}

async function addCityFlow(): Promise<void> {
  const name = await ask("  Nombre de la ciudad: ");
  if (!name) {
    printError("Nombre vacío.");
    return;
  }
  printSuccess("Buscando ciudad...");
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

async function removeCityFlow(): Promise<void> {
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

async function setDefaultFlow(): Promise<void> {
  const cities = await getCities();
  const defaultName = await getDefaultCity();
  if (cities.length === 0) {
    printError("No hay ciudades guardadas.");
    return;
  }
  printCityList(cities, defaultName);
  const idx = parseInt(await ask("  Número de la ciudad default: "), 10);
  if (isNaN(idx) || idx < 1 || idx > cities.length) {
    printError("Opción inválida.");
    return;
  }
  const target = cities[idx - 1]!;
  await setDefault(target.name);
  printSuccess(`${target.name} es ahora la ciudad default.`);
}

async function settingsFlow(): Promise<void> {
  const unit = await toggleUnit();
  printSuccess(`Unidad cambiada a ${unit.toUpperCase()}.`);
}

async function main(): Promise<void> {
  let running = true;

  while (running) {
    printHeader();
    const cities = await getCities();
    const unit = await getUnit();
    printMenu(cities.length, unit);

    const option = await ask("  Selecciona una opción: ");

    switch (option) {
      case "1":
        await weatherDefault();
        break;
      case "2":
        await weatherAll();
        break;
      case "3":
        await addCityFlow();
        break;
      case "4":
        await removeCityFlow();
        break;
      case "5":
        await setDefaultFlow();
        break;
      case "6":
        await forecastDefault();
        break;
      case "7":
        await forecastAll();
        break;
      case "8":
        await settingsFlow();
        break;
      case "9":
        running = false;
        break;
      default:
        printError("Opción inválida.");
    }

    if (running) await pause();
  }

  close();
  console.log();
}

main();
