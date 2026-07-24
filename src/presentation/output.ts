import type { WeatherData, ForecastDay } from "../types/Weather";
import { getWeatherDescription } from "../utils/descriptions";
import { getUnitSymbol } from "../utils/format";
import { CYAN, YELLOW, GREEN, RED, BLUE, BOLD, DIM, RESET } from "../utils/colors";
import { WEEKDAYS } from "../utils/constants";

export function printWeather(cityName: string, data: WeatherData, unit: string): void {
  const unitSymbol = getUnitSymbol(unit);
  console.log();
  console.log(`${GREEN}${BOLD}  ${cityName}${RESET}`);
  console.log(`  ${DIM}Temperatura:${RESET} ${YELLOW}${BOLD}${data.temperature}${unitSymbol}${RESET}`);
  console.log(`  ${DIM}Humedad:${RESET}     ${data.humidity}%`);
  console.log(`  ${DIM}Viento:${RESET}      ${data.windSpeed} km/h`);
}

export function printForecast(cityName: string, days: ForecastDay[], unit: string): void {
  const unitSymbol = getUnitSymbol(unit);
  console.log();
  console.log(`${GREEN}${BOLD}  ${cityName}${RESET} ${DIM}— pronóstico 7 días${RESET}`);
  console.log(`  ${CYAN}${"Fecha".padEnd(12)}${"Día".padEnd(5)}${"Clima".padEnd(24)}${"Máx".padEnd(7)}${"Mín".padEnd(7)}${"Prec."}${RESET}`);
  for (const day of days) {
    const dow = WEEKDAYS[new Date(day.date + "T00:00:00").getDay()] ?? "";
    const desc = getWeatherDescription(day.weatherCode);
    console.log(
      `  ${day.date} ${dow.padEnd(5)}${desc.padEnd(24)}` +
      `${RED}${String(day.tempMax).padEnd(7)}${RESET}` +
      `${BLUE}${String(day.tempMin).padEnd(7)}${RESET}` +
      `${day.precipitationProbability}%`
    );
  }
}

export function printCityList(cities: { name: string }[], defaultName: string): void {
  console.log();
  if (cities.length === 0) {
    console.log(`  ${DIM}No hay ciudades guardadas.${RESET}`);
    return;
  }
  cities.forEach((c, i) => {
    const marker = c.name === defaultName ? `${GREEN} ★ default${RESET}` : "";
    console.log(`  ${YELLOW}${i + 1}.${RESET} ${c.name}${marker}`);
  });
}

export function printSuccess(msg: string): void {
  console.log(`  ${GREEN}✓${RESET} ${msg}`);
}

export function printError(msg: string): void {
  console.log(`  ${RED}✗${RESET} ${msg}`);
}
