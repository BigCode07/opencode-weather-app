import { describe, test, expect } from "bun:test";
import { stripAnsi, visibleWidth, padVisible } from "../../src/utils/box";

describe("stripAnsi", () => {
  test("removes ANSI codes", () => {
    expect(stripAnsi("\x1b[31mred\x1b[0m")).toBe("red");
  });

  test("returns plain string unchanged", () => {
    expect(stripAnsi("hello")).toBe("hello");
  });
});

describe("visibleWidth", () => {
  test("counts ASCII chars as 1", () => {
    expect(visibleWidth("hello")).toBe(5);
  });

  test("counts emoji as 2", () => {
    expect(visibleWidth("🌧")).toBe(2);
  });

  test("ignores ANSI codes", () => {
    expect(visibleWidth("\x1b[31mred\x1b[0m")).toBe(3);
  });
});

describe("padVisible", () => {
  test("pads to desired width", () => {
    expect(padVisible("hi", 5)).toBe("hi   ");
  });

  test("does not truncate", () => {
    expect(padVisible("hello", 3)).toBe("hello");
  });
});
