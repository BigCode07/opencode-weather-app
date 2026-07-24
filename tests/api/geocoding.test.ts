import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { searchCity } from "../../src/api/geocoding";

const originalFetch = globalThis.fetch;

describe("searchCity", () => {
  beforeEach(() => {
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
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  test("returns CityCoords for found city", async () => {
    const city = await searchCity("Buenos Aires");
    expect(city).toEqual({ name: "Buenos Aires", lat: -34.6, lon: -58.3 });
  });

  test("returns null when no results", async () => {
    globalThis.fetch = mock(async () => ({
      json: async () => ({ results: [] }),
    })) as any;

    const city = await searchCity("Xyz");
    expect(city).toBeNull();
  });

  test("returns null when no results field", async () => {
    globalThis.fetch = mock(async () => ({
      json: async () => ({}),
    })) as any;

    const city = await searchCity("Xyz");
    expect(city).toBeNull();
  });
});
