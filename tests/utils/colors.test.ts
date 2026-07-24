import { describe, test, expect } from "bun:test";
import { BORDER, HEADER, TEXT, DIM, ACCENT, COLD, HOT, SUCCESS, ERROR, WARNING, BOLD, RESET } from "../../src/utils/colors";

describe("colors constants", () => {
  test("all color tokens are non-empty strings", () => {
    expect(BORDER.length).toBeGreaterThan(0);
    expect(HEADER.length).toBeGreaterThan(0);
    expect(TEXT.length).toBeGreaterThan(0);
    expect(DIM.length).toBeGreaterThan(0);
    expect(ACCENT.length).toBeGreaterThan(0);
    expect(COLD.length).toBeGreaterThan(0);
    expect(HOT.length).toBeGreaterThan(0);
    expect(SUCCESS.length).toBeGreaterThan(0);
    expect(ERROR.length).toBeGreaterThan(0);
    expect(WARNING.length).toBeGreaterThan(0);
    expect(BOLD.length).toBeGreaterThan(0);
    expect(RESET.length).toBeGreaterThan(0);
  });

  test("BOLD and RESET are ANSI escape sequences", () => {
    expect(BOLD).toContain("\x1b[");
    expect(RESET).toContain("\x1b[");
  });
});
