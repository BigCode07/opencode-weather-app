import { load, save } from "./base";

export async function getUnit(): Promise<"celsius" | "fahrenheit"> {
  const data = await load();
  return data.unit;
}

export async function toggleUnit(): Promise<"celsius" | "fahrenheit"> {
  const data = await load();
  data.unit = data.unit === "celsius" ? "fahrenheit" : "celsius";
  await save(data);
  return data.unit;
}
