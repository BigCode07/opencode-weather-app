import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { printWeather, printForecast, printCityList, printSuccess, printError, printInfo } from "../../src/presentation/output";
import type { WeatherData, ForecastDay } from "../../src/types/Weather";

const originalLog = console.log;

describe("printWeather", () => {
  let logs: string[] = [];

  beforeEach(() => {
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
  });

  test("outputs city name and weather data", async () => {
    const data: WeatherData = {
      temperature: 22,
      humidity: 50,
      windSpeed: 10,
      weatherCode: 0,
    };
    await printWeather("Córdoba", data, "celsius");
    const output = logs.join("\n");
    expect(output).toContain("CÓRDOBA");
    expect(output).toContain("22");
    expect(output).toContain("50%");
    expect(output).toContain("10km/h");
  });
});

describe("printForecast", () => {
  let logs: string[] = [];

  beforeEach(() => {
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
  });

  test("outputs forecast for all days", async () => {
    const days: ForecastDay[] = [
      { date: "2024-01-01", tempMax: 25, tempMin: 15, weatherCode: 0, precipitationProbability: 10 },
      { date: "2024-01-02", tempMax: 26, tempMin: 16, weatherCode: 1, precipitationProbability: 20 },
    ];
    await printForecast("Córdoba", days, "celsius");
    const output = logs.join("\n");
    expect(output).toContain("PRONÓSTICO 7 DÍAS");
    expect(output).toContain("Córdoba");
    expect(output).toContain("25");
    expect(output).toContain("15");
  });
});

describe("printCityList", () => {
  let logs: string[] = [];

  beforeEach(() => {
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
  });

  test("outputs empty list message", async () => {
    await printCityList([], "Córdoba");
    const output = logs.join("\n");
    expect(output).toContain("No hay ciudades guardadas");
  });

  test("outputs cities with default marker", async () => {
    await printCityList([{ name: "Córdoba" }, { name: "Buenos Aires" }], "Córdoba");
    const output = logs.join("\n");
    expect(output).toContain("Córdoba");
    expect(output).toContain("Buenos Aires");
    expect(output).toContain("default");
  });
});

describe("printSuccess", () => {
  let logs: string[] = [];

  beforeEach(() => {
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
  });

  test("outputs success message", () => {
    printSuccess("Ciudad agregada");
    expect(logs[0]).toContain("Ciudad agregada");
  });
});

describe("printError", () => {
  let logs: string[] = [];

  beforeEach(() => {
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
  });

  test("outputs error message", () => {
    printError("Algo salió mal");
    expect(logs[0]).toContain("Algo salió mal");
  });
});

describe("printInfo", () => {
  let logs: string[] = [];

  beforeEach(() => {
    logs = [];
    console.log = mock((...args: any[]) => {
      logs.push(args.join(" "));
    });
  });

  afterEach(() => {
    console.log = originalLog;
  });

  test("outputs info message", () => {
    printInfo("Buscando...");
    expect(logs[0]).toContain("Buscando...");
  });
});
