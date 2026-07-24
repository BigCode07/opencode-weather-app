import { join } from "path";
import { homedir } from "os";
import { mkdirSync } from "fs";
import type { CityCoords } from "./api";

interface StorageData {
  default: string;
  cities: CityCoords[];
  unit: "celsius" | "fahrenheit";
}

const DIR = join(homedir(), ".weather-cli");
const FILE = join(DIR, "cities.json");

const defaultData: StorageData = {
  default: "Córdoba",
  cities: [{ name: "Córdoba", lat: -31.40648, lon: -64.18853 }],
  unit: "celsius",
};

function ensureDir(): void {
  mkdirSync(DIR, { recursive: true });
}

export async function load(): Promise<StorageData> {
  try {
    const file = Bun.file(FILE);
    if (await file.exists()) {
      return (await file.json()) as StorageData;
    }
  } catch {
    // archivo corrupto o inexistente
  }
  return { ...defaultData };
}

export async function save(data: StorageData): Promise<void> {
  ensureDir();
  await Bun.write(FILE, JSON.stringify(data, null, 2));
}

export async function getCities(): Promise<CityCoords[]> {
  const data = await load();
  return data.cities;
}

export async function getDefaultCity(): Promise<string> {
  const data = await load();
  return data.default;
}

export async function getDefaultCoords(): Promise<CityCoords | null> {
  const data = await load();
  if (!data.default) return null;
  return data.cities.find((c) => c.name === data.default) ?? null;
}

export async function addCity(city: CityCoords): Promise<boolean> {
  const data = await load();
  if (data.cities.some((c) => c.name === city.name)) {
    return false;
  }
  data.cities.push(city);
  if (!data.default) {
    data.default = city.name;
  }
  await save(data);
  return true;
}

export async function removeCity(name: string): Promise<boolean> {
  const data = await load();
  const idx = data.cities.findIndex((c) => c.name === name);
  if (idx === -1) return false;
  data.cities.splice(idx, 1);
  if (data.default === name) {
    data.default = data.cities[0]?.name ?? "";
  }
  await save(data);
  return true;
}

export async function setDefault(name: string): Promise<boolean> {
  const data = await load();
  if (!data.cities.some((c) => c.name === name)) return false;
  data.default = name;
  await save(data);
  return true;
}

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
