import * as readline from "readline";
import { DIM, RESET } from "../utils/colors";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(`${DIM}>${RESET} ${question}`, (answer) => resolve(answer.trim()));
  });
}

export function close(): void {
  rl.close();
}

export function pause(): Promise<void> {
  if (!process.stdin.isTTY) {
    return Promise.resolve();
  }
  return ask(`${DIM}Presiona Enter para continuar...${RESET}`).then(() => {});
}
