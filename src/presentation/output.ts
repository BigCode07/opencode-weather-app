import type { WeatherData, ForecastDay } from "../types/Weather";
import type { ForecastNotification } from "../utils/forecastMonitor";
import { getWeatherDescription, getShortWeatherDescription } from "../utils/descriptions";
import { getWeatherSymbol, getWeatherArt } from "../utils/symbols";
import { getUnitSymbol } from "../utils/format";
import {
  BORDER, HEADER, ACCENT, COLD, HOT, TEXT, DIM, SUCCESS, ERROR,
  BOLD, RESET, SUBTLE, SURFACE, SURFACE_LIT, SURFACE_HOT,
} from "../utils/colors";
import { WEEKDAYS, PANEL_WIDTH } from "../utils/constants";
import {
  topDouble, bottomDouble, sepDouble, sepLabel, top, bottom, sep,
  line, padVisible,
} from "../utils/box";

function tempColor(temp: number, unit: string): string {
  const celsius = unit === "celsius" ? temp : ((temp - 32) * 5) / 9;
  if (celsius <= 10) return COLD;
  if (celsius >= 30) return HOT;
  return ACCENT;
}

function tempBgColor(temp: number, unit: string): string {
  const celsius = unit === "celsius" ? temp : ((temp - 32) * 5) / 9;
  if (celsius <= 10) return SURFACE_HOT;
  if (celsius >= 30) return SURFACE_LIT;
  return SURFACE;
}

/* ───────── Typewriter reveal helper ───────── */
function isRunningInTest(): boolean {
  try {
    throw new Error();
  } catch (e) {
    return ((e as Error).stack ?? "").includes(".test.ts");
  }
}

export async function revealText(
  text: string,
  delay = 12,
  newline = true,
): Promise<void> {
  if (isRunningInTest() || !process.stdout.isTTY) {
    console.log(text);
    return;
  }
  for (const char of text) {
    process.stdout.write(char);
    await new Promise((r) => setTimeout(r, delay));
  }
  if (newline) process.stdout.write("\n");
}

export async function revealLines(lines: string[], delay = 18): Promise<void> {
  for (const line of lines) {
    await revealText(line, delay, true);
  }
}

/* ───────── Gauge helpers ───────── */
function buildTempGauge(celsius: number): string {
  const blocks = Math.min(10, Math.max(0, Math.round((celsius + 10) / 5.5)));
  const empty = 10 - blocks;
  const color = celsius <= 10 ? COLD : celsius >= 30 ? HOT : ACCENT;
  return `${color}${"█".repeat(blocks)}${DIM}${"░".repeat(empty)}${RESET}`;
}

function buildHumidityGauge(humidity: number): string {
  const blocks = Math.min(8, Math.max(0, Math.round(humidity / 12.5)));
  const empty = 8 - blocks;
  return `${COLD}${"▓".repeat(blocks)}${DIM}${"░".repeat(empty)}${RESET}`;
}

function buildWindIndicator(speed: number): string {
  const arrows = speed < 5 ? "►" : speed < 15 ? "►►" : speed < 30 ? "►►►" : "►►►►";
  return `${DIM}${arrows}${RESET}`;
}

function buildArtLine(artLine: string, text: string, w = PANEL_WIDTH): string {
  const combined = `  ${artLine}  ${text}`;
  return line(padVisible(combined, w));
}

/* ───────── Weather Card (Premium) ───────── */
export async function printWeather(
  cityName: string,
  data: WeatherData,
  unit: string,
): Promise<void> {
  const art = getWeatherArt(data.weatherCode);
  const desc = getWeatherDescription(data.weatherCode);
  const unitSymbol = getUnitSymbol(unit);
  const tColor = tempColor(data.temperature, unit);
  const celsius = unit === "celsius" ? data.temperature : ((data.temperature - 32) * 5) / 9;

  const tempStr = `${tColor}${BOLD}${data.temperature}${unitSymbol}${RESET}`;
  const tempGauge = buildTempGauge(celsius);
  const humGauge = buildHumidityGauge(data.humidity);
  const windIndicator = buildWindIndicator(data.windSpeed);

  const lines: string[] = [
    "",
    topDouble(),
    line(padVisible(`  ${HEADER}${BOLD}${cityName.toUpperCase()}${RESET}`, PANEL_WIDTH)),
    sepDouble(),
    buildArtLine(art[0]!, "", PANEL_WIDTH),
    buildArtLine(art[1]!, `     ${tempStr}`, PANEL_WIDTH),
    buildArtLine(art[2]!, `  ${TEXT}${desc}${RESET}`, PANEL_WIDTH),
    buildArtLine(art[3]!, "", PANEL_WIDTH),
    buildArtLine(art[4]!, "", PANEL_WIDTH),
    sepDouble(),
    line(
      padVisible(
        `  ${DIM}Hum${RESET} ${TEXT}${data.humidity}%${RESET}  ${humGauge}  ${DIM}Wnd${RESET} ${TEXT}${data.windSpeed}km/h${RESET}  ${windIndicator}`,
        PANEL_WIDTH,
      ),
    ),
    line(
      padVisible(
        `  ${DIM}Temp${RESET}  ${tempGauge}  ${TEXT}${Math.round(celsius)}°C${RESET}`,
        PANEL_WIDTH,
      ),
    ),
    bottomDouble(),
    "",
  ];
  await revealLines(lines, 16);
}

/* ───────── Forecast Table (Premium) ───────── */
export async function printForecast(
  cityName: string,
  days: ForecastDay[],
  unit: string,
): Promise<void> {
  const unitSymbol = getUnitSymbol(unit);

  const header: string[] = [
    "",
    topDouble(),
    line(
      padVisible(
        `  ${DIM}PRONÓSTICO 7 DÍAS${RESET}  ${TEXT}· ${cityName}${RESET}`,
        PANEL_WIDTH,
      ),
    ),
    sepDouble(),
    line(
      padVisible(
        `  ${DIM}Día${RESET}        ${DIM}Clima${RESET}         ${DIM}Temp.${RESET}      ${DIM}Prec.${RESET}`,
        PANEL_WIDTH,
      ),
    ),
    sepLabel("", PANEL_WIDTH),
  ];
  await revealLines(header, 14);

  for (const day of days) {
    const dow = WEEKDAYS[new Date(day.date + "T00:00:00").getDay()] ?? "";
    const dateShort = day.date.slice(5).replace("-", "/");
    const sym = getWeatherSymbol(day.weatherCode);
    const shortDesc = getShortWeatherDescription(day.weatherCode);
    const tempStr = `${ACCENT}${day.tempMax}${unitSymbol}${RESET}${DIM}/${RESET}${COLD}${day.tempMin}${unitSymbol}${RESET}`;
    const precStr = `${TEXT}${day.precipitationProbability}%${RESET}`;

    const row = `  ${TEXT}${dow} ${dateShort}${RESET}  ${sym} ${TEXT}${padVisible(shortDesc, 10)}${RESET} ${tempStr}  ${precStr}`;
    await revealText(line(padVisible(row, PANEL_WIDTH)), 10, true);
  }

  const footer = bottomDouble();
  await revealText(footer, 8, true);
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
    topDouble(),
    line(padVisible(`  ${HEADER}${BOLD}CIUDADES GUARDADAS${RESET}`, PANEL_WIDTH)),
    sepDouble(),
  ];
  await revealLines(lines, 14);

  for (const c of cities) {
    const marker = c.name === defaultName ? `  ${SUCCESS}● default${RESET}` : "";
    const row = `  ${ACCENT}${String(cities.indexOf(c) + 1).padStart(2, "0")}${RESET}  ${TEXT}${c.name}${RESET}${marker}`;
    await revealText(line(padVisible(row, PANEL_WIDTH)), 10, true);
  }

  await revealText(bottomDouble(), 8, true);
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
    topDouble(),
    line(
      padVisible(
        `  ${SUCCESS}${BOLD}⚠  PRONÓSTICO ACTUALIZADO${RESET}`,
        PANEL_WIDTH,
      ),
    ),
    sepDouble(),
  ];
  await revealLines(lines, 14);

  for (const n of notifications) {
    const timeStr = n.timestamp.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const row = `  ${ACCENT}▸${RESET}  ${TEXT}${n.cityName}${RESET}  ${DIM}· ${timeStr}${RESET}`;
    await revealText(line(padVisible(row, PANEL_WIDTH)), 10, true);
  }

  await revealText(bottomDouble(), 8, true);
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
    topDouble(),
    line(padVisible(`  ${HEADER}${BOLD}RESULTADOS DE BÚSQUEDA${RESET}`, PANEL_WIDTH)),
    sepDouble(),
  ];
  await revealLines(lines, 14);

  for (let i = 0; i < results.length; i++) {
    const r = results[i]!;
    const row = `  ${ACCENT}${String(i + 1).padStart(2, "0")}${RESET}  ${TEXT}${r.name}${RESET}  ${DIM}(${r.country})${RESET}`;
    await revealText(line(padVisible(row, PANEL_WIDTH)), 10, true);
  }

  await revealText(bottomDouble(), 8, true);
  await revealText("", 8, true);
}

/* ───────── Settings Panel ───────── */
export async function printSettings(currentUnit: string): Promise<void> {
  const lines: string[] = [
    "",
    topDouble(),
    line(padVisible(`  ${HEADER}${BOLD}AJUSTES${RESET}`, PANEL_WIDTH)),
    sepDouble(),
    line(
      padVisible(
        `  ${ACCENT}▸ 1${RESET}  ${TEXT}Unidad: ${BOLD}${currentUnit.toUpperCase()}${RESET}`,
        PANEL_WIDTH,
      ),
    ),
    line(padVisible(`  ${ACCENT}▸ 2${RESET}  ${TEXT}Cambiar unidad${RESET}`, PANEL_WIDTH)),
    line(padVisible(`  ${ACCENT}▸ 3${RESET}  ${TEXT}Volver al menú${RESET}`, PANEL_WIDTH)),
    bottomDouble(),
    "",
  ];
  await revealLines(lines, 14);
}
