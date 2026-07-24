import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { setDefaultFlow } from "../../src/actions/setDefaultCity";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { setReadline, clearReadline } from "../../src/presentation/input";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalLog = console.log;

describe("setDefaultFlow", () => {
  let tempDir: string;
  let tempFile: string;
  let logs: string[] = [];

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), "weather-test-"));
    tempFile = join(tempDir, "cities.json");
    setStoragePaths(tempDir, tempFile);
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
    resetStoragePaths();
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch { /* ignore */ }
  });

  test("sets default city successfully", async () => {
    await save({
      default: "Córdoba",
      cities: [
        { name: "Córdoba", lat: -31.4, lon: -64.1 },
        { name: "Buenos Aires", lat: -34.6, lon: -58.3 },
      ],
      unit: "celsius",
    });

    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb("2"),
      close: () => {},
    } as any);

    await setDefaultFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Buenos Aires es ahora la ciudad default");
  });

  test("shows error for invalid option", async () => {
    await save({
      default: "Córdoba",
      cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }],
      unit: "celsius",
    });

    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb("99"),
      close: () => {},
    } as any);

    await setDefaultFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Opción inválida");
  });
});
