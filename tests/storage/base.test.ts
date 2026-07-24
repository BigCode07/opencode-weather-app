import { describe, test, expect, beforeEach, afterEach } from "bun:test";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";
import { load, save, setStoragePaths, resetStoragePaths, defaultData } from "../../src/storage/base";
import type { StorageData } from "../../src/storage/base";

describe("storage/base", () => {
  let tempDir: string;
  let tempFile: string;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), "weather-test-"));
    tempFile = join(tempDir, "cities.json");
    setStoragePaths(tempDir, tempFile);
  });

  afterEach(() => {
    resetStoragePaths();
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch { /* ignore */ }
  });

  test("load returns default data when file does not exist", async () => {
    const data = await load();
    expect(data).toEqual(defaultData);
  });

  test("save and load roundtrip", async () => {
    const custom: StorageData = {
      default: "Buenos Aires",
      cities: [{ name: "Buenos Aires", lat: -34.6, lon: -58.38 }],
      unit: "fahrenheit",
    };
    await save(custom);
    const loaded = await load();
    expect(loaded).toEqual(custom);
  });

  test("load returns default on corrupt file", async () => {
    await Bun.write(tempFile, "not json");
    const data = await load();
    expect(data).toEqual(defaultData);
  });
});
