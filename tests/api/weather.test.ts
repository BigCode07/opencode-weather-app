import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { fetchWeather, fetchForecast } from "../../src/api/weather";

const originalFetch = globalThis.fetch;

describe("fetchWeather", () => {
  beforeEach(() => {
    globalThis.fetch = mock(async () => ({
      json: async () => ({
        current: {
          temperature_2m: 22.5,
          relative_humidity_2m: 60,
          wind_speed_10m: 10,
          weather_code: 0,
        },
      }),
    })) as any;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  test("returns WeatherData", async () => {
    const data = await fetchWeather(-31.4, -64.1, "celsius");
    expect(data).toEqual({
      temperature: 22.5,
      humidity: 60,
      windSpeed: 10,
      weatherCode: 0,
    });
  });
});

describe("fetchForecast", () => {
  beforeEach(() => {
    globalThis.fetch = mock(async () => ({
      json: async () => ({
        daily: {
          time: ["2024-01-01", "2024-01-02"],
          weather_code: [0, 1],
          temperature_2m_max: [25, 26],
          temperature_2m_min: [15, 16],
          precipitation_probability_max: [10, 20],
        },
      }),
    })) as any;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  test("returns ForecastData with days array", async () => {
    const data = await fetchForecast(-31.4, -64.1, "celsius");
    expect(data.daily).toHaveLength(2);
    expect(data.daily[0]).toEqual({
      date: "2024-01-01",
      tempMax: 25,
      tempMin: 15,
      weatherCode: 0,
      precipitationProbability: 10,
    });
  });

  test("throws when daily is missing", async () => {
    globalThis.fetch = mock(async () => ({
      json: async () => ({ current: {} }),
    })) as any;

    expect(fetchForecast(-31.4, -64.1, "celsius")).rejects.toThrow("Respuesta sin bloque daily");
  });
});
