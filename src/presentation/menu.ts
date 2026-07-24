import { BORDER, HEADER, ACCENT, DIM, TEXT, BOLD, RESET, SUBTLE } from "../utils/colors";
import { PANEL_WIDTH } from "../utils/constants";
import { topDouble, bottomDouble, sepDouble, sepLabel, line, padVisible } from "../utils/box";

export function printHeader(): void {
  console.log();
  console.log(topDouble());
  const title = `  ${HEADER}${BOLD}◈  WEATHER CLI${RESET}`;
  console.log(line(padVisible(title, PANEL_WIDTH)));
  console.log(bottomDouble());
  console.log();
}

export async function printMenu(cityCount: number, unit: string): Promise<void> {
  const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

  console.log(topDouble());
  await delay(30);

  // CONSULTAR
  console.log(line(padVisible(`  ${DIM}CONSULTAR${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(sepLabel("consultar", PANEL_WIDTH));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 1${RESET}  ${TEXT}Clima de ciudad default${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 2${RESET}  ${TEXT}Clima de todas las ciudades${RESET}  ${DIM}· ${cityCount} guardada${cityCount !== 1 ? "s" : ""}${RESET}`, PANEL_WIDTH)));
  await delay(20);

  console.log(sepDouble());
  await delay(20);

  // GESTIONAR
  console.log(line(padVisible(`  ${DIM}GESTIONAR${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(sepLabel("gestionar", PANEL_WIDTH));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 3${RESET}  ${TEXT}Buscar y agregar ciudad${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 4${RESET}  ${TEXT}Eliminar ciudad${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 5${RESET}  ${TEXT}Establecer ciudad default${RESET}`, PANEL_WIDTH)));
  await delay(20);

  console.log(sepDouble());
  await delay(20);

  // PRONÓSTICO
  console.log(line(padVisible(`  ${DIM}PRONÓSTICO${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(sepLabel("pronóstico", PANEL_WIDTH));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 6${RESET}  ${TEXT}Pronóstico 7 días (default)${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 7${RESET}  ${TEXT}Pronóstico 7 días (todas)${RESET}  ${DIM}· ${cityCount} guardada${cityCount !== 1 ? "s" : ""}${RESET}`, PANEL_WIDTH)));
  await delay(20);

  console.log(sepDouble());
  await delay(20);

  // CONFIG
  console.log(line(padVisible(`  ${DIM}CONFIGURACIÓN${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(sepLabel("config", PANEL_WIDTH));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 8${RESET}  ${TEXT}Ajustes${RESET}  ${DIM}· ${unit.toUpperCase()}${RESET}`, PANEL_WIDTH)));
  await delay(20);
  console.log(line(padVisible(`  ${ACCENT}▸ 9${RESET}  ${TEXT}Salir${RESET}`, PANEL_WIDTH)));

  console.log(bottomDouble());
  console.log();
}
