import { HEADER, ACCENT, DIM, TEXT, BOLD, RESET } from "../utils/colors";
import { PANEL_WIDTH } from "../utils/constants";
import { sepLine, sepDotted, padVisible, visibleWidth } from "../utils/box";

function center(str: string, w = PANEL_WIDTH): string {
  const vis = visibleWidth(str);
  const pad = Math.max(0, w - vis);
  const left = Math.floor(pad / 2);
  const right = pad - left;
  return " ".repeat(left) + str + " ".repeat(right);
}

export function printHeader(): void {
  console.log();
  console.log(sepLine());
  console.log(center(`${HEADER}${BOLD}WEATHER CLI${RESET}`));
  console.log(sepLine());
  console.log();
}

export function printMenu(cityCount: number, unit: string): void {
  console.log(sepLine());
  console.log();

  // CONSULTAR
  console.log(`  ${DIM}Consultar${RESET}`);
  console.log(sepDotted());
  console.log(`  ${ACCENT}▸ 1${RESET}  ${TEXT}Clima de ciudad default${RESET}`);
  console.log(`  ${ACCENT}▸ 2${RESET}  ${TEXT}Clima de todas las ciudades${RESET}  ${DIM}· ${cityCount} guardada${cityCount !== 1 ? "s" : ""}${RESET}`);
  console.log();

  // GESTIONAR
  console.log(`  ${DIM}Gestionar${RESET}`);
  console.log(sepDotted());
  console.log(`  ${ACCENT}▸ 3${RESET}  ${TEXT}Buscar y agregar ciudad${RESET}`);
  console.log(`  ${ACCENT}▸ 4${RESET}  ${TEXT}Eliminar ciudad${RESET}`);
  console.log(`  ${ACCENT}▸ 5${RESET}  ${TEXT}Establecer ciudad default${RESET}`);
  console.log();

  // PRONÓSTICO
  console.log(`  ${DIM}Pronóstico${RESET}`);
  console.log(sepDotted());
  console.log(`  ${ACCENT}▸ 6${RESET}  ${TEXT}Pronóstico 7 días (default)${RESET}`);
  console.log(`  ${ACCENT}▸ 7${RESET}  ${TEXT}Pronóstico 7 días (todas)${RESET}  ${DIM}· ${cityCount} guardada${cityCount !== 1 ? "s" : ""}${RESET}`);
  console.log();

  // CONFIG
  console.log(`  ${DIM}Configuración${RESET}`);
  console.log(sepDotted());
  console.log(`  ${ACCENT}▸ 8${RESET}  ${TEXT}Ajustes${RESET}  ${DIM}· ${unit.toUpperCase()}${RESET}`);
  console.log(`  ${ACCENT}▸ 9${RESET}  ${TEXT}Salir${RESET}`);
  console.log();

  console.log(sepLine());
  console.log();
}
