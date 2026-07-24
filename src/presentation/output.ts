import type { WeatherData, ForecastDay } from "../types/Weather";
import type { ForecastNotification } from "../utils/forecastMonitor";
import { getWeatherDescription, getShortWeatherDescription } from "../utils/descriptions";
import { getWeatherSymbol } from "../utils/symbols";
import { getUnitSymbol } from "../utils/format";
import {
  BORDER, HEADER, ACCENT, COLD, HOT, TEXT, DIM, SUCCESS, ERROR,
  BOLD, RESET,
} from "../utils/colors";
import { WEEKDAYS, PANEL_WIDTH } from "../utils/constants";
import {
  sepLine, sepDotted, padVisible, visibleWidth,
} from "../utils/box";

function tempColor(celsius: number): string {
  if (celsius <= 10) return COLD;
  if (celsius >= 30) return HOT;
  return ACCENT;
}

function buildTempGauge(celsius: number): string {
  const blocks = Math.min(18, Math.max(0, Math.round((celsius + 10) / 2.8)));
  const empty = 18 - blocks;
  const color = tempColor(celsius);
  return `${color}${"█".repeat(blocks)}${DIM}${"░".repeat(empty)}${RESET}`;
}

function center(str: string, w = PANEL_WIDTH): string {
  const vis = visibleWidth(str);
  const pad = Math.max(0, w - vis);
  const left = Math.floor(pad / 2);
  const right = pad - left;
  return " ".repeat(left) + str + " ".repeat(right);
}

/* ───────── Reveal helpers (no animation) ───────── */
export async function revealText(
  text: string,
  _delay = 12,
  _newline = true,
): Promise<void> {
  console.log(text);
}

export async function revealLines(lines: string[], _delay = 18): Promise<void> {
  for (const l of lines) {
    console.log(l);
  }
}

/* ───────── Weather Card (Paper) ───────── */
export async function printWeather(
  cityName: string,
  data: WeatherData,
  unit: string,
): Promise<void> {
  const sym = getWeatherSymbol(data.weatherCode);
  const desc = getWeatherDescription(data.weatherCode);
  const unitSymbol = getUnitSymbol(unit);
  const celsius = unit === "celsius" ? data.temperature : ((data.temperature - 32) * 5) / 9;
  const tColor = tempColor(celsius);

  const tempStr = `${tColor}${BOLD}${data.temperature}${unitSymbol}${RESET}`;
  const tempGauge = buildTempGauge(celsius);

  const lines: string[] = [
    "",
    sepLine(),
    center(`${HEADER}${BOLD}${cityName.toUpperCase()}${RESET}`),
    sepLine(),
    "",
    center(`${TEXT}${BOLD}${sym}${RESET}`),
    "",
    center(`${tempStr}`),
    center(`${TEXT}${desc}${RESET}`),
    "",
    sepDotted(),
    "",
    `  ${DIM}Humedad${RESET} ${TEXT}${data.humidity}%${RESET}` + " ".repeat(Math.max(0, PANEL_WIDTH - visibleWidth(`  ${DIM}Humedad${RESET} ${TEXT}${data.humidity}%${RESET}`) - visibleWidth(`${DIM}Viento${RESET} ${TEXT}${data.windSpeed}km/h${RESET}`))) + `${DIM}Viento${RESET} ${TEXT}${data.windSpeed}km/h${RESET}`,
    "",
    sepLine(),
    padVisible(
      `  ${DIM}Temp${RESET}  ${tempGauge}`,
      PANEL_WIDTH - visibleWidth(`  ${TEXT}${Math.round(celsius)}°C${RESET}`)
    ) + `${TEXT}${Math.round(celsius)}°C${RESET}`,
    sepLine(),
    "",
  ];
  await revealLines(lines, 16);
}

/* ───────── Forecast Table (Paper) ───────── */
export async function printForecast(
  cityName: string,
  days: ForecastDay[],
  unit: string,
): Promise<void> {
  const unitSymbol = getUnitSymbol(unit);

  const header: string[] = [
    "",
    sepLine(),
    center(`${DIM}PRONÓSTICO 7 DÍAS${RESET}  ${TEXT}· ${cityName}${RESET}`),
    sepLine(),
    "",
    padVisible(
      `  ${DIM}Día${RESET}`,
      12,
    ) + padVisible(
      `${DIM}Clima${RESET}`,
      14,
    ) + padVisible(
      `${DIM}Temp.${RESET}`,
      12,
    ) + `${DIM}Prec.${RESET}`,
    sepDotted(),
  ];
  await revealLines(header, 14);

  for (const day of days) {
    const dow = WEEKDAYS[new Date(day.date + "T00:00:00").getDay()] ?? "";
    const dateShort = day.date.slice(5).replace("-", "/");
    const sym = getWeatherSymbol(day.weatherCode);
    const shortDesc = getShortWeatherDescription(day.weatherCode);
    const tempStr = `${ACCENT}${day.tempMax}${unitSymbol}${RESET}${DIM}/${RESET}${COLD}${day.tempMin}${unitSymbol}${RESET}`;
    const precStr = `${TEXT}${day.precipitationProbability}%${RESET}`;

    const row = padVisible(`  ${TEXT}${dow} ${dateShort}${RESET}`, 12)
      + padVisible(`${sym} ${TEXT}${shortDesc}${RESET}`, 14)
      + padVisible(tempStr, 12)
      + precStr;
    await revealText(row, 10, true);
  }

  await revealText("", 8, true);
  await revealText(sepLine(), 8, true);
  await revealText("", 8, true);
}

/* ───────── City List ───────── */
export async function printCityList(
  cities: { name: string }[],
  defaultName: string,
): Promise<void> {
  if (cities.length === 0) {
    await revealText(`  ${DIM}No hay ciudades guardadas.${RESET}`, 20, true);
    return;
  }

  const lines: string[] = [
    "",
    sepLine(),
    center(`${HEADER}${BOLD}CIUDADES GUARDADAS${RESET}`),
    sepLine(),
    "",
  ];
  await revealLines(lines, 14);

  for (const c of cities) {
    const marker = c.name === defaultName ? `  ${SUCCESS}● default${RESET}` : "";
    const row = `  ${ACCENT}${String(cities.indexOf(c) + 1).padStart(2, "0")}${RESET}  ${TEXT}${c.name}${RESET}${marker}`;
    await revealText(row, 10, true);
  }

  await revealText("", 8, true);
  await revealText(sepLine(), 8, true);
  await revealText("", 8, true);
}

/* ───────── Feedback ───────── */
export function printSuccess(msg: string): void {
  console.log(`  ${SUCCESS}✔${RESET}  ${TEXT}${msg}${RESET}`);
}

export function printError(msg: string): void {
  console.log(`  ${ERROR}✘${RESET}  ${TEXT}${msg}${RESET}`);
}

export function printInfo(msg: string): void {
  console.log(`  ${DIM}→${RESET}  ${TEXT}${msg}${RESET}`);
}

/* ───────── Forecast Change Alert ───────── */
export async function printForecastChange(
  notifications: ForecastNotification[],
): Promise<void> {
  const lines: string[] = [
    "",
    sepLine(),
    center(`${SUCCESS}${BOLD}⚠  PRONÓSTICO ACTUALIZADO${RESET}`),
    sepLine(),
    "",
  ];
  await revealLines(lines, 14);

  for (const n of notifications) {
    const timeStr = n.timestamp.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const row = `  ${ACCENT}▸${RESET}  ${TEXT}${n.cityName}${RESET}  ${DIM}· ${timeStr}${RESET}`;
    await revealText(row, 10, true);
  }

  await revealText("", 8, true);
  await revealText(sepLine(), 8, true);
  await revealText("", 8, true);
}

/* ───────── Search Results ───────── */
export async function printSearchResults(
  results: { name: string; country: string; lat: number; lon: number }[],
): Promise<void> {
  if (results.length === 0) {
    printError("No se encontraron ciudades.");
    return;
  }

  const lines: string[] = [
    "",
    sepLine(),
    center(`${HEADER}${BOLD}RESULTADOS DE BÚSQUEDA${RESET}`),
    sepLine(),
    "",
  ];
  await revealLines(lines, 14);

  for (let i = 0; i < results.length; i++) {
    const r = results[i]!;
    const row = `  ${ACCENT}${String(i + 1).padStart(2, "0")}${RESET}  ${TEXT}${r.name}${RESET}  ${DIM}(${r.country})${RESET}`;
    await revealText(row, 10, true);
  }

  await revealText("", 8, true);
  await revealText(sepLine(), 8, true);
  await revealText("", 8, true);
}

/* ───────── Settings Panel ───────── */
export async function printSettings(currentUnit: string): Promise<void> {
  const lines: string[] = [
    "",
    sepLine(),
    center(`${HEADER}${BOLD}AJUSTES${RESET}`),
    sepLine(),
    "",
    center(`${ACCENT}▸ 1${RESET}  ${TEXT}Unidad: ${BOLD}${currentUnit.toUpperCase()}${RESET}`),
    center(`${ACCENT}▸ 2${RESET}  ${TEXT}Cambiar unidad${RESET}`),
    center(`${ACCENT}▸ 3${RESET}  ${TEXT}Volver al menú${RESET}`),
    sepLine(),
    "",
  ];
  await revealLines(lines, 14);
}
