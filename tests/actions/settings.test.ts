import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { settingsFlow } from "../../src/actions/settings";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalLog = console.log;

describe("settingsFlow", () => {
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

  test("toggles unit and prints success", async () => {
    await save({ default: "Córdoba", cities: [], unit: "celsius" });
    await settingsFlow();
    const output = logs.join("\n");
    expect(output).toContain("Unidad cambiada a FAHRENHEIT");
  });
});
