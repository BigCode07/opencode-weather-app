import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { forecastDefault, forecastAll } from "../../src/actions/getForecast";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalFetch = globalThis.fetch;
const originalLog = console.log;

describe("forecastDefault", () => {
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
    globalThis.fetch = mock(async () => ({
      json: async () => ({
        daily: {
          time: ["2024-01-01"],
          weather_code: [0],
          temperature_2m_max: [25],
          temperature_2m_min: [15],
          precipitation_probability_max: [10],
        },
      }),
    })) as any;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    console.log = originalLog;
    resetStoragePaths();
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch { /* ignore */ }
  });

  test("prints forecast for default city", async () => {
    await save({ default: "Córdoba", cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }], unit: "celsius" });
    await forecastDefault();
    const output = logs.join("\n");
    expect(output).toContain("Pronóstico 7 días");
  });

  test("prints error when no default city", async () => {
    await save({ default: "", cities: [], unit: "celsius" });
    await forecastDefault();
    const output = logs.join("\n");
    expect(output).toContain("No hay ciudad default configurada");
  });
});

describe("forecastAll", () => {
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
    globalThis.fetch = mock(async () => ({
      json: async () => ({
        daily: {
          time: ["2024-01-01"],
          weather_code: [0],
          temperature_2m_max: [25],
          temperature_2m_min: [15],
          precipitation_probability_max: [10],
        },
      }),
    })) as any;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    console.log = originalLog;
    resetStoragePaths();
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch { /* ignore */ }
  });

  test("prints forecast for all cities", async () => {
    await save({
      default: "Córdoba",
      cities: [
        { name: "Córdoba", lat: -31.4, lon: -64.1 },
        { name: "Buenos Aires", lat: -34.6, lon: -58.3 },
      ],
      unit: "celsius",
    });
    await forecastAll();
    const output = logs.join("\n");
    expect(output).toContain("Córdoba");
    expect(output).toContain("Buenos Aires");
  });

  test("prints error when no cities", async () => {
    await save({ default: "", cities: [], unit: "celsius" });
    await forecastAll();
    const output = logs.join("\n");
    expect(output).toContain("No hay ciudades guardadas");
  });
});
