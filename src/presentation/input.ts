import * as readline from "readline";
import { DIM, RESET } from "../utils/colors";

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

export function pause(): Promise<void> {
  return ask(`\n  ${DIM}Presiona Enter para continuar...${RESET}`).then(() => {});
}
