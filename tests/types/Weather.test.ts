import { describe, test, expect } from "bun:test";
import type { WeatherData, ForecastDay, ForecastData } from "../../src/types/Weather";

describe("WeatherData type", () => {
  test("accepts valid weather data object", () => {
    const data: WeatherData = {
      temperature: 22.5,
      humidity: 60,
      windSpeed: 10,
      weatherCode: 0,
    };
    expect(data.temperature).toBe(22.5);
    expect(data.humidity).toBe(60);
    expect(data.windSpeed).toBe(10);
    expect(data.weatherCode).toBe(0);
  });
});

describe("ForecastDay type", () => {
  test("accepts valid forecast day object", () => {
    const day: ForecastDay = {
      date: "2024-01-01",
      tempMax: 25,
      tempMin: 15,
      weatherCode: 0,
      precipitationProbability: 10,
    };
    expect(day.date).toBe("2024-01-01");
    expect(day.tempMax).toBe(25);
    expect(day.tempMin).toBe(15);
    expect(day.weatherCode).toBe(0);
    expect(day.precipitationProbability).toBe(10);
  });
});

describe("ForecastData type", () => {
  test("accepts valid forecast data object", () => {
    const forecast: ForecastData = {
      daily: [
        {
          date: "2024-01-01",
          tempMax: 25,
          tempMin: 15,
          weatherCode: 0,
          precipitationProbability: 10,
        },
      ],
    };
    expect(forecast.daily).toHaveLength(1);
    expect(forecast.daily[0]!.tempMax).toBe(25);
  });
});
