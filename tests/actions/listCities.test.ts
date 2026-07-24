import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { listCities } from "../../src/actions/listCities";
import { setStoragePaths, resetStoragePaths, save } from "../../src/storage/base";
import { join } from "path";
import { tmpdir } from "os";
import { mkdtempSync, rmSync } from "fs";

const originalLog = console.log;

describe("listCities", () => {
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

  test("prints city list", async () => {
    await save({
      default: "Córdoba",
      cities: [
        { name: "Córdoba", lat: -31.4, lon: -64.1 },
        { name: "Buenos Aires", lat: -34.6, lon: -58.3 },
      ],
      unit: "celsius",
    });
    await listCities();
    const output = logs.join("\n");
    expect(output).toContain("Córdoba");
    expect(output).toContain("Buenos Aires");
    expect(output).toContain("default");
  });
});
