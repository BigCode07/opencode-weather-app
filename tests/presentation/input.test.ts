import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { ask, setReadline, clearReadline } from "../../src/presentation/input";
import * as readline from "readline";

describe("ask", () => {
  let fakeRl: readline.Interface;

  beforeEach(() => {
    fakeRl = {
      question: mock((_prompt: string, cb: (answer: string) => void) => {
        cb("  respuesta  ");
      }),
      close: mock(() => {}),
    } as any;

    setReadline(fakeRl);
  });

  afterEach(() => {
    clearReadline();
  });

  test("returns trimmed answer", async () => {
    const answer = await ask("Pregunta:");
    expect(answer).toBe("respuesta");
  });
});
