import { BORDER, HEADER, ACCENT, DIM, TEXT, BOLD, RESET } from "../utils/colors";
import { PANEL_WIDTH } from "../utils/constants";
import { top, bottom, line, padVisible } from "../utils/box";

export function printHeader(): void {
  console.log();
  console.log(top());
  const title = `  ${HEADER}${BOLD}🌤  WEATHER CLI${RESET}`;
  console.log(line(padVisible(title, PANEL_WIDTH)));
  console.log(bottom());
  console.log();
}

export function printMenu(cityCount: number, unit: string): void {
  const opts = [
    `${ACCENT}1.${RESET}  ${TEXT}Clima de ciudad default${RESET}`,
    `${ACCENT}2.${RESET}  ${TEXT}Clima de todas las ciudades${RESET}  ${DIM}· ${cityCount} guardada${cityCount !== 1 ? "s" : ""}${RESET}`,
    `${ACCENT}3.${RESET}  ${TEXT}Buscar y agregar ciudad${RESET}`,
    `${ACCENT}4.${RESET}  ${TEXT}Eliminar ciudad${RESET}`,
    `${ACCENT}5.${RESET}  ${TEXT}Establecer ciudad default${RESET}`,
    `${ACCENT}6.${RESET}  ${TEXT}Pronóstico 7 días (ciudad default)${RESET}`,
    `${ACCENT}7.${RESET}  ${TEXT}Pronóstico 7 días (todas las ciudades)${RESET}  ${DIM}· ${cityCount} guardada${cityCount !== 1 ? "s" : ""}${RESET}`,
    `${ACCENT}8.${RESET}  ${TEXT}Ajustes${RESET}  ${DIM}· ${unit.toUpperCase()}${RESET}`,
    `${ACCENT}9.${RESET}  ${TEXT}Salir${RESET}`,
  ];

  for (const o of opts) {
    console.log(`  ${o}`);
  }
  console.log();
}
