import { describe, test, expect } from "bun:test";
import { WEEKDAYS, PANEL_WIDTH } from "../../src/utils/constants";

describe("constants", () => {
  test("WEEKDAYS has 7 days starting with domingo", () => {
    expect(WEEKDAYS).toHaveLength(7);
    expect(WEEKDAYS[0]).toBe("dom");
    expect(WEEKDAYS[6]).toBe("sáb");
  });

  test("PANEL_WIDTH is 50", () => {
    expect(PANEL_WIDTH).toBe(50);
  });
});
