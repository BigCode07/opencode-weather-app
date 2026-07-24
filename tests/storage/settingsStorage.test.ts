import { describe, test, expect, beforeEach, afterEach } from "bun:test";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { getUnit, toggleUnit } from "../../src/storage/settingsStorage";

describe("settingsStorage", () => {
  let tempDir: string;
  let tempFile: string;

  beforeEach(async () => {
    tempDir = mkdtempSync(join(tmpdir(), "weather-test-"));
    tempFile = join(tempDir, "cities.json");
    setStoragePaths(tempDir, tempFile);
    await save({ default: "Córdoba", cities: [], unit: "celsius" });
  });

  afterEach(() => {
    resetStoragePaths();
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch { /* ignore */ }
  });

  test("getUnit returns stored unit", async () => {
    const unit = await getUnit();
    expect(unit).toBe("celsius");
  });

  test("toggleUnit switches to fahrenheit", async () => {
    const unit = await toggleUnit();
    expect(unit).toBe("fahrenheit");
  });

  test("toggleUnit switches back to celsius", async () => {
    await toggleUnit();
    const unit = await toggleUnit();
    expect(unit).toBe("celsius");
  });
});
