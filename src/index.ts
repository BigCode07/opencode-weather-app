import { printHeader, printMenu } from "./presentation/menu";
import { ask, pause, close } from "./presentation/input";
import { printError, printForecastChange } from "./presentation/output";
import { weatherDefault, weatherAll } from "./actions/getWeather";
import { forecastDefault, forecastAll } from "./actions/getForecast";
import { addCityFlow } from "./actions/addCity";
import { removeCityFlow } from "./actions/removeCity";
import { setDefaultFlow } from "./actions/setDefaultCity";
import { settingsFlow } from "./actions/settings";
import { getCities } from "./storage/citiesStorage";
import { getUnit } from "./storage/settingsStorage";
import {
  startForecastMonitor,
  stopForecastMonitor,
  consumeNotifications,
} from "./utils/forecastMonitor";

async function main(): Promise<void> {
  let running = true;
  startForecastMonitor();

  while (running) {
    const notes = consumeNotifications();
    if (notes.length > 0) {
      await printForecastChange(notes);
      await pause();
    }

    printHeader();
    const cities = await getCities();
    const unit = await getUnit();
    await printMenu(cities.length, unit);

    const option = await ask("Selecciona una opción: ");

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

  stopForecastMonitor();
  close();
  console.log();
}

main();
