import type { WeatherData, ForecastDay } from "../types/Weather";
import type { ForecastNotification } from "../utils/forecastMonitor";
import { getWeatherDescription, getShortWeatherDescription } from "../utils/descriptions";
import { getWeatherSymbol } from "../utils/symbols";
import { getUnitSymbol } from "../utils/format";
import { BORDER, HEADER, ACCENT, COLD, HOT, TEXT, DIM, SUCCESS, ERROR, BOLD, RESET } from "../utils/colors";
import { WEEKDAYS, PANEL_WIDTH } from "../utils/constants";
import { topDouble, bottomDouble, sepDouble, sepLabel, top, bottom, sep, line, padVisible } from "../utils/box";

function tempColor(temp: number, unit: string): string {
  const celsius = unit === "celsius" ? temp : ((temp - 32) * 5) / 9;
  if (celsius <= 10) return COLD;
  if (celsius >= 30) return HOT;
  return ACCENT;
}

/* ───────── Weather Card ───────── */
export function printWeather(cityName: string, data: WeatherData, unit: string): void {
  const sym = getWeatherSymbol(data.weatherCode);
  const desc = getWeatherDescription(data.weatherCode);
  const unitSymbol = getUnitSymbol(unit);
  const tColor = tempColor(data.temperature, unit);

  console.log();
  console.log(topDouble());
  console.log(line(padVisible(`  ${HEADER}${BOLD}${sym}  ${cityName.toUpperCase()}${RESET}`, PANEL_WIDTH)));
  console.log(sepDouble());

  // Big centered temperature
  const tempLine = `     ${tColor}${BOLD}${data.temperature}${unitSymbol}${RESET}  ${TEXT}${desc}${RESET}`;
  console.log(line(padVisible(tempLine, PANEL_WIDTH)));
  console.log(line(padVisible("", PANEL_WIDTH))); // spacer

  // Data row: Humidity | Wind
  const humidityStr = `${DIM}Hum${RESET} ${TEXT}${data.humidity}%${RESET}`;
  const windStr = `${DIM}Wnd${RESET} ${TEXT}${data.windSpeed}km/h${RESET}`;
  const dataRow = `  ${humidityStr}      ${windStr}`;
  console.log(line(padVisible(dataRow, PANEL_WIDTH)));

  console.log(bottomDouble());
  console.log();
}

/* ───────── Forecast Table ───────── */
export function printForecast(cityName: string, days: ForecastDay[], unit: string): void {
  const unitSymbol = getUnitSymbol(unit);

  console.log();
  console.log(topDouble());
  console.log(line(padVisible(`  ${DIM}PRONÓSTICO 7 DÍAS${RESET}  ${TEXT}· ${cityName}${RESET}`, PANEL_WIDTH)));
  console.log(sepDouble());

  // Headers
  const hDay = `${DIM}Día${RESET}`;
  const hWeather = `${DIM}Clima${RESET}`;
  const hTemp = `${DIM}Temp.${RESET}`;
  const hPrec = `${DIM}Prec.${RESET}`;
  const headerText = `  ${hDay}        ${hWeather}         ${hTemp}      ${hPrec}`;
  console.log(line(padVisible(headerText, PANEL_WIDTH)));
  console.log(sepLabel("", PANEL_WIDTH));

  for (const day of days) {
    const dow = WEEKDAYS[new Date(day.date + "T00:00:00").getDay()] ?? "";
    const dateShort = day.date.slice(5).replace("-", "/");
    const sym = getWeatherSymbol(day.weatherCode);
    const shortDesc = getShortWeatherDescription(day.weatherCode);
    const tempStr = `${ACCENT}${day.tempMax}${unitSymbol}${RESET}${DIM}/${RESET}${COLD}${day.tempMin}${unitSymbol}${RESET}`;
    const precStr = `${TEXT}${day.precipitationProbability}%${RESET}`;

    const row = `  ${TEXT}${dow} ${dateShort}${RESET}  ${sym} ${TEXT}${padVisible(shortDesc, 10)}${RESET} ${tempStr}  ${precStr}`;
    console.log(line(padVisible(row, PANEL_WIDTH)));
  }

  console.log(bottomDouble());
  console.log();
}

/* ───────── City List ───────── */
export function printCityList(cities: { name: string }[], defaultName: string): void {
  console.log();
  if (cities.length === 0) {
    console.log(`  ${DIM}No hay ciudades guardadas.${RESET}`);
    return;
  }

  console.log(topDouble());
  console.log(line(padVisible(`  ${HEADER}${BOLD}CIUDADES GUARDADAS${RESET}`, PANEL_WIDTH)));
  console.log(sepDouble());

  cities.forEach((c, i) => {
    const marker = c.name === defaultName ? `  ${SUCCESS}● default${RESET}` : "";
    const row = `  ${ACCENT}${String(i + 1).padStart(2, "0")}${RESET}  ${TEXT}${c.name}${RESET}${marker}`;
    console.log(line(padVisible(row, PANEL_WIDTH)));
  });

  console.log(bottomDouble());
  console.log();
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
export function printForecastChange(notifications: ForecastNotification[]): void {
  console.log();
  console.log(topDouble());
  console.log(line(padVisible(`  ${SUCCESS}${BOLD}⚠  PRONÓSTICO ACTUALIZADO${RESET}`, PANEL_WIDTH)));
  console.log(sepDouble());

  for (const n of notifications) {
    const timeStr = n.timestamp.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    const row = `  ${ACCENT}▸${RESET}  ${TEXT}${n.cityName}${RESET}  ${DIM}· ${timeStr}${RESET}`;
    console.log(line(padVisible(row, PANEL_WIDTH)));
  }

  console.log(bottomDouble());
  console.log();
}
