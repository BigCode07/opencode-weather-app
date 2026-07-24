import * as readline from "readline";
import type { WeatherData, ForecastDay } from "./api";
import { getWeatherDescription } from "./api";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

export function close(): void {
  rl.close();
}

const CYAN = "\x1b[36m";
const YELLOW = "\x1b[33m";
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const BLUE = "\x1b[34m";
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const RESET = "\x1b[0m";

const LINE = "═".repeat(40);

export function printHeader(): void {
  console.log();
  console.log(`${CYAN}${BOLD}${LINE}${RESET}`);
  console.log(`${CYAN}${BOLD}         WEATHER CLI${RESET}`);
  console.log(`${CYAN}${BOLD}${LINE}${RESET}`);
}

export function printMenu(cityCount: number, unit: string): void {
  console.log(`  ${YELLOW}1.${RESET} Clima de ciudad default`);
  console.log(`  ${YELLOW}2.${RESET} Clima de todas las ciudades ${DIM}(${cityCount})${RESET}`);
  console.log(`  ${YELLOW}3.${RESET} Buscar y agregar ciudad`);
  console.log(`  ${YELLOW}4.${RESET} Eliminar ciudad`);
  console.log(`  ${YELLOW}5.${RESET} Establecer ciudad default`);
  console.log(`  ${YELLOW}6.${RESET} Pronóstico 7 días (ciudad default)`);
  console.log(`  ${YELLOW}7.${RESET} Pronóstico 7 días (todas las ciudades) ${DIM}(${cityCount})${RESET}`);
  console.log(`  ${YELLOW}8.${RESET} Ajustes (${unit.toUpperCase()})`);
  console.log(`  ${YELLOW}9.${RESET} Salir`);
  console.log(`${CYAN}${BOLD}${LINE}${RESET}`);
}

export function printWeather(cityName: string, data: WeatherData, unit: string): void {
  const unitSymbol = unit === "celsius" ? "°C" : "°F";
  console.log();
  console.log(`${GREEN}${BOLD}  ${cityName}${RESET}`);
  console.log(`  ${DIM}Temperatura:${RESET} ${YELLOW}${BOLD}${data.temperature}${unitSymbol}${RESET}`);
  console.log(`  ${DIM}Humedad:${RESET}     ${data.humidity}%`);
  console.log(`  ${DIM}Viento:${RESET}      ${data.windSpeed} km/h`);
}

const WEEKDAYS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

export function printForecast(cityName: string, days: ForecastDay[], unit: string): void {
  const unitSymbol = unit === "celsius" ? "°C" : "°F";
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

export function pause(): Promise<void> {
  return ask(`\n  ${DIM}Presiona Enter para continuar...${RESET}`).then(() => {});
}
