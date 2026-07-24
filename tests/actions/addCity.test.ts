import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { addCityFlow } from "../../src/actions/addCity";
import { setStoragePaths, resetStoragePaths } from "../../src/storage/base";
import { setReadline, clearReadline } from "../../src/presentation/input";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalFetch = globalThis.fetch;
const originalLog = console.log;

describe("addCityFlow", () => {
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

  test("adds city successfully", async () => {
    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb("Buenos Aires"),
      close: () => {},
    } as any);

    globalThis.fetch = mock(async () => ({
      json: async () => ({
        results: [
          {
            name: "Buenos Aires",
            latitude: -34.6,
            longitude: -58.3,
            country: "Argentina",
          },
        ],
      }),
    })) as any;

    await addCityFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Buenos Aires agregada");
  });

  test("shows error for empty name", async () => {
    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb(""),
      close: () => {},
    } as any);

    await addCityFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Nombre vacío");
  });

  test("shows error when city not found", async () => {
    setReadline({
      question: (_prompt: string, cb: (answer: string) => void) => cb("Xyz123"),
      close: () => {},
    } as any);

    globalThis.fetch = mock(async () => ({
      json: async () => ({ results: [] }),
    })) as any;

    await addCityFlow();
    clearReadline();

    const output = logs.join("\n");
    expect(output).toContain("Ciudad no encontrada");
  });
});
