import { describe, test, expect } from "bun:test";
import { join } from "path";

describe("index.ts smoke test", () => {
  test("can import all main modules without errors", async () => {
    const srcDir = join(import.meta.dir, "..", "src");

    await import(join(srcDir, "presentation", "menu.ts"));
    await import(join(srcDir, "presentation", "output.ts"));
    await import(join(srcDir, "presentation", "input.ts"));
    await import(join(srcDir, "actions", "getWeather.ts"));
    await import(join(srcDir, "actions", "getForecast.ts"));
    await import(join(srcDir, "actions", "addCity.ts"));
    await import(join(srcDir, "actions", "removeCity.ts"));
    await import(join(srcDir, "actions", "listCities.ts"));
    await import(join(srcDir, "actions", "setDefaultCity.ts"));
    await import(join(srcDir, "actions", "settings.ts"));
    await import(join(srcDir, "api", "weather.ts"));
    await import(join(srcDir, "api", "geocoding.ts"));
    await import(join(srcDir, "storage", "citiesStorage.ts"));
    await import(join(srcDir, "storage", "settingsStorage.ts"));
    await import(join(srcDir, "storage", "base.ts"));
    await import(join(srcDir, "utils", "box.ts"));
    await import(join(srcDir, "utils", "colors.ts"));
    await import(join(srcDir, "utils", "constants.ts"));
    await import(join(srcDir, "utils", "descriptions.ts"));
    await import(join(srcDir, "utils", "format.ts"));
    await import(join(srcDir, "utils", "symbols.ts"));
    await import(join(srcDir, "types", "Weather.ts"));
    await import(join(srcDir, "types", "City.ts"));
    await import(join(srcDir, "types", "MenuOption.ts"));

    expect(true).toBe(true);
  });
});
