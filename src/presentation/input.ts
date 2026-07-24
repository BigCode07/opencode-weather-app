import * as readline from "readline";
import { DIM, RESET } from "../utils/colors";

let _rl: readline.Interface | null = null;

export function setReadline(rl: readline.Interface): void {
  _rl = rl;
}

export function clearReadline(): void {
  if (_rl) {
    _rl.close();
    _rl = null;
  }
}

function getRl(): readline.Interface {
  if (!_rl) {
    _rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }
  return _rl;
}

export function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    getRl().question(`${DIM}>${RESET} ${question}`, (answer) => resolve(answer.trim()));
  });
}

export function close(): void {
  if (_rl) {
    _rl.close();
    _rl = null;
  }
}

export function pause(): Promise<void> {
  if (!process.stdin.isTTY) {
    return Promise.resolve();
  }
  return ask(`${DIM}Presiona Enter para continuar...${RESET}`).then(() => {});
}
