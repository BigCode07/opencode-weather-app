import { describe, test, expect } from "bun:test";
import { getUnitSymbol } from "../../src/utils/format";

describe("getUnitSymbol", () => {
  test("returns °C for celsius", () => {
    expect(getUnitSymbol("celsius")).toBe("°C");
  });

  test("returns °F for fahrenheit", () => {
    expect(getUnitSymbol("fahrenheit")).toBe("°F");
  });

  test("returns °F for unknown unit", () => {
    expect(getUnitSymbol("kelvin")).toBe("°F");
  });
});
