import { describe, test, expect } from "bun:test";
import { getWeatherDescription, getShortWeatherDescription } from "../../src/utils/descriptions";

describe("getWeatherDescription", () => {
  test("returns description for known code 0", () => {
    expect(getWeatherDescription(0)).toBe("Despejado");
  });

  test("returns description for known code 61", () => {
    expect(getWeatherDescription(61)).toBe("Lluvia ligera");
  });

  test("returns fallback for unknown code", () => {
    expect(getWeatherDescription(999)).toBe("Código 999");
  });
});

describe("getShortWeatherDescription", () => {
  test("returns short description for known code", () => {
    expect(getShortWeatherDescription(0)).toBe("Despejado");
  });

  test("returns fallback for unknown code", () => {
    expect(getShortWeatherDescription(999)).toBe("Code 999");
  });
});
