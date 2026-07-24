import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { removeCityFlow } from "../../src/actions/removeCity";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { setReadline, clearReadline } from "../../src/presentation/input";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalLog = console.log;

describe("removeCityFlow", () => {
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

  test("removes city successfully", async () => {
    await save({ default: "Córdoba", cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }], unit: "celsius" });

    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb("1"),
      close: () => {},
    } as any);

    await removeCityFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Córdoba eliminada");
  });

  test("shows error when no cities", async () => {
    await save({ default: "", cities: [], unit: "celsius" });
    await removeCityFlow();
    const output = logs.join("\n");
    expect(output).toContain("No hay ciudades guardadas");
  });

  test("shows error for invalid option", async () => {
    await save({ default: "Córdoba", cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }], unit: "celsius" });

    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb("99"),
      close: () => {},
    } as any);

    await removeCityFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Opción inválida");
  });
});
