import { describe, test, expect } from "bun:test";
import { getWeatherSymbol } from "../../src/utils/symbols";

describe("getWeatherSymbol", () => {
  test("returns symbol for known code 0", () => {
    expect(getWeatherSymbol(0)).toBe("☀️");
  });

  test("returns symbol for known code 95", () => {
    expect(getWeatherSymbol(95)).toBe("⚡");
  });

  test("returns ❓ for unknown code", () => {
    expect(getWeatherSymbol(999)).toBe("❓");
  });
});
