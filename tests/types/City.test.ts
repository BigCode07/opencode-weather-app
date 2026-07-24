import { describe, test, expect } from "bun:test";
import type { CityCoords } from "../../src/types/City";

describe("CityCoords type", () => {
  test("accepts valid city coordinates object", () => {
    const city: CityCoords = {
      name: "Córdoba",
      lat: -31.40648,
      lon: -64.18853,
    };
    expect(city.name).toBe("Córdoba");
    expect(city.lat).toBe(-31.40648);
    expect(city.lon).toBe(-64.18853);
  });
});
