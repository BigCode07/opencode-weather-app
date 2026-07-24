import { describe, test, expect, beforeEach, afterEach } from "bun:test";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { getCities, getDefaultCity, getDefaultCoords, addCity, removeCity, setDefault } from "../../src/storage/citiesStorage";

describe("citiesStorage", () => {
  let tempDir: string;
  let tempFile: string;

  beforeEach(async () => {
    tempDir = mkdtempSync(join(tmpdir(), "weather-test-"));
    tempFile = join(tempDir, "cities.json");
    setStoragePaths(tempDir, tempFile);
    await save({ default: "Córdoba", cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }], unit: "celsius" });
  });

  afterEach(() => {
    resetStoragePaths();
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch { /* ignore */ }
  });

  test("getCities returns stored cities", async () => {
    const cities = await getCities();
    expect(cities).toEqual([{ name: "Córdoba", lat: -31.4, lon: -64.1 }]);
  });

  test("getDefaultCity returns default city name", async () => {
    const name = await getDefaultCity();
    expect(name).toBe("Córdoba");
  });

  test("getDefaultCoords returns coords of default city", async () => {
    const coords = await getDefaultCoords();
    expect(coords).toEqual({ name: "Córdoba", lat: -31.4, lon: -64.1 });
  });

  test("getDefaultCoords returns null when no default", async () => {
    await save({ default: "", cities: [{ name: "Córdoba", lat: -31.4, lon: -64.1 }], unit: "celsius" });
    const coords = await getDefaultCoords();
    expect(coords).toBeNull();
  });

  test("addCity adds new city", async () => {
    const added = await addCity({ name: "Buenos Aires", lat: -34.6, lon: -58.3 });
    expect(added).toBe(true);
    const cities = await getCities();
    expect(cities).toHaveLength(2);
  });

  test("addCity returns false for duplicate", async () => {
    const added = await addCity({ name: "Córdoba", lat: -31.4, lon: -64.1 });
    expect(added).toBe(false);
  });

  test("addCity sets default when empty default", async () => {
    await save({ default: "", cities: [], unit: "celsius" });
    await addCity({ name: "Rosario", lat: -32.9, lon: -60.6 });
    const name = await getDefaultCity();
    expect(name).toBe("Rosario");
  });

  test("removeCity removes city", async () => {
    const removed = await removeCity("Córdoba");
    expect(removed).toBe(true);
    const cities = await getCities();
    expect(cities).toHaveLength(0);
  });

  test("removeCity returns false for unknown city", async () => {
    const removed = await removeCity("Mars");
    expect(removed).toBe(false);
  });

  test("removeCity updates default if removed city was default", async () => {
    await addCity({ name: "Buenos Aires", lat: -34.6, lon: -58.3 });
    const removed = await removeCity("Córdoba");
    expect(removed).toBe(true);
    const def = await getDefaultCity();
    expect(def).toBe("Buenos Aires");
  });

  test("setDefault changes default city", async () => {
    await addCity({ name: "Buenos Aires", lat: -34.6, lon: -58.3 });
    const ok = await setDefault("Buenos Aires");
    expect(ok).toBe(true);
    expect(await getDefaultCity()).toBe("Buenos Aires");
  });

  test("setDefault returns false for unknown city", async () => {
    const ok = await setDefault("Mars");
    expect(ok).toBe(false);
  });
});
