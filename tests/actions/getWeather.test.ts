import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { weatherDefault, weatherAll } from "../../src/actions/getWeather";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalFetch = globalThis.fetch;
const originalLog = console.log;

describe("weatherDefault", () => {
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
        current: {
          temperature_2m: 22,
          relative_humidity_2m: 50,
          wind_speed_10m: 10,
          weather_code: 0,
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

  test("prints weather for default city", async () => {
    await save({ default: "Córdoba", cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }], unit: "celsius" });
    await weatherDefault();
    const output = logs.join("\n");
    expect(output).toContain("CÓRDOBA");
    expect(output).toContain("22");
  });

  test("prints error when no default city", async () => {
    await save({ default: "", cities: [], unit: "celsius" });
    await weatherDefault();
    const output = logs.join("\n");
    expect(output).toContain("No hay ciudad default configurada");
  });
});

describe("weatherAll", () => {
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
        current: {
          temperature_2m: 22,
          relative_humidity_2m: 50,
          wind_speed_10m: 10,
          weather_code: 0,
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

  test("prints weather for all cities", async () => {
    await save({
      default: "Córdoba",
      cities: [
        { name: "Córdoba", lat: -31.4, lon: -64.1 },
        { name: "Buenos Aires", lat: -34.6, lon: -58.3 },
      ],
      unit: "celsius",
    });
    await weatherAll();
    const output = logs.join("\n");
    expect(output).toContain("CÓRDOBA");
    expect(output).toContain("BUENOS AIRES");
  });

  test("prints error when no cities", async () => {
    await save({ default: "", cities: [], unit: "celsius" });
    await weatherAll();
    const output = logs.join("\n");
    expect(output).toContain("No hay ciudades guardadas");
  });
});
