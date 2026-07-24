import type { WeatherData, ForecastDay } from "../types/Weather";
import { getWeatherDescription, getShortWeatherDescription } from "../utils/descriptions";
import { getWeatherSymbol } from "../utils/symbols";
import { getUnitSymbol } from "../utils/format";
import { BORDER, HEADER, ACCENT, COLD, HOT, TEXT, DIM, SUCCESS, ERROR, BOLD, RESET } from "../utils/colors";
import { WEEKDAYS, PANEL_WIDTH } from "../utils/constants";
import { top, bottom, sep, line, padVisible } from "../utils/box";

function tempColor(temp: number, unit: string): string {
  const celsius = unit === "celsius" ? temp : ((temp - 32) * 5) / 9;
  if (celsius <= 10) return COLD;
  if (celsius >= 30) return HOT;
  return ACCENT;
}

export function printWeather(cityName: string, data: WeatherData, unit: string): void {
  const sym = getWeatherSymbol(data.weatherCode);
  const desc = getWeatherDescription(data.weatherCode);
  const unitSymbol = getUnitSymbol(unit);
  const tColor = tempColor(data.temperature, unit);

  console.log();
  console.log(`  ${HEADER}${BOLD}${sym}  ${cityName}${RESET}`);
  console.log(`  ${BORDER}${"─".repeat(PANEL_WIDTH)}${RESET}`);
  console.log(`  ${DIM}Temperatura${RESET}  ${tColor}${BOLD}${data.temperature}${unitSymbol}${RESET}`);
  console.log(`  ${DIM}Humedad${RESET}     ${TEXT}${data.humidity}%${RESET}`);
  console.log(`  ${DIM}Viento${RESET}      ${TEXT}${data.windSpeed} km/h${RESET}`);
  console.log(`  ${DIM}Estado${RESET}      ${TEXT}${sym}  ${desc}${RESET}`);
  console.log();
}

export function printForecast(cityName: string, days: ForecastDay[], unit: string): void {
  const unitSymbol = getUnitSymbol(unit);
  const title = `${DIM}Pronóstico 7 días${RESET}  ${TEXT}· ${cityName}${RESET}`;

  console.log();
  console.log(top());
  console.log(line(padVisible(`  ${title}`, PANEL_WIDTH)));
  console.log(sep());

  const hDay = `${DIM}Día${RESET}`;
  const hWeather = `${DIM}Clima${RESET}`;
  const hTemp = `${DIM}Temp.${RESET}`;
  const hPrec = `${DIM}Prec.${RESET}`;
  const headerText = `  ${hDay}         ${hWeather}          ${hTemp}       ${hPrec}`;
  console.log(line(padVisible(headerText, PANEL_WIDTH)));
  console.log(sep());

  for (const day of days) {
    const dow = WEEKDAYS[new Date(day.date + "T00:00:00").getDay()] ?? "";
    const dateShort = day.date.slice(5).replace("-", "/");
    const sym = getWeatherSymbol(day.weatherCode);
    const shortDesc = getShortWeatherDescription(day.weatherCode);
    const tempStr = `${ACCENT}${day.tempMax}${unitSymbol}${RESET} ${DIM}/${RESET} ${COLD}${day.tempMin}${unitSymbol}${RESET}`;
    const precStr = `${TEXT}${day.precipitationProbability}%${RESET}`;

    const row = `  ${TEXT}${dow} ${dateShort}${RESET}  ${sym} ${TEXT}${shortDesc}${RESET}  ${tempStr}  ${precStr}`;
    console.log(line(padVisible(row, PANEL_WIDTH)));
  }

  console.log(bottom());
  console.log();
}

export function printCityList(cities: { name: string }[], defaultName: string): void {
  console.log();
  if (cities.length === 0) {
    console.log(`  ${DIM}No hay ciudades guardadas.${RESET}`);
    return;
  }

  console.log(top());
  console.log(line(padVisible(`  ${HEADER}${BOLD}Ciudades guardadas${RESET}`, PANEL_WIDTH)));
  console.log(sep());

  cities.forEach((c, i) => {
    const marker = c.name === defaultName ? `  ${SUCCESS}★ default${RESET}` : "";
    const row = `  ${ACCENT}${i + 1}.${RESET}  ${TEXT}${c.name}${RESET}${marker}`;
    console.log(line(padVisible(row, PANEL_WIDTH)));
  });

  console.log(bottom());
  console.log();
}

export function printSuccess(msg: string): void {
  console.log(`  ${SUCCESS}✓${RESET}  ${TEXT}${msg}${RESET}`);
}

export function printError(msg: string): void {
  console.log(`  ${ERROR}✗${RESET}  ${TEXT}${msg}${RESET}`);
}

export function printInfo(msg: string): void {
  console.log(`  ${DIM}→${RESET}  ${TEXT}${msg}${RESET}`);
}
