import { CYAN, YELLOW, BOLD, DIM, RESET } from "../utils/colors";
import { LINE } from "../utils/constants";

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
