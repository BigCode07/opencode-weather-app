import { describe, test, expect, mock, beforeEach, afterEach } from "bun:test";
import { printHeader, printMenu } from "../../src/presentation/menu";

const originalLog = console.log;

describe("printHeader", () => {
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

  test("outputs header with title", () => {
    printHeader();
    const output = logs.join("\n");
    expect(output).toContain("WEATHER CLI");
  });
});

describe("printMenu", () => {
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

  test("outputs all menu options", () => {
    printMenu(2, "celsius");
    const output = logs.join("\n");
    expect(output).toContain("▸ 1");
    expect(output).toContain("▸ 2");
    expect(output).toContain("▸ 9");
    expect(output).toContain("Salir");
  });

  test("shows plural for multiple cities", () => {
    printMenu(2, "celsius");
    const output = logs.join("\n");
    expect(output).toContain("guardadas");
  });

  test("shows singular for one city", () => {
    printMenu(1, "celsius");
    const output = logs.join("\n");
    expect(output).toContain("guardada");
  });
});
