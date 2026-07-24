import { describe, test, expect } from "bun:test";
import type { MenuOption } from "../../src/types/MenuOption";

describe("MenuOption type", () => {
  test("accepts valid menu option values", () => {
    const opt1: MenuOption = "1";
    const opt9: MenuOption = "9";
    expect(opt1).toBe("1");
    expect(opt9).toBe("9");
  });
});
