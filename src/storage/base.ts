import { join } from "path";
import { homedir } from "os";
import { mkdirSync } from "fs";
import type { CityCoords } from "../types/City";

export interface StorageData {
  default: string;
  cities: CityCoords[];
  unit: "celsius" | "fahrenheit";
}

export const DIR = join(homedir(), ".weather-cli");
export const FILE = join(DIR, "cities.json");

export const defaultData: StorageData = {
  default: "Córdoba",
  cities: [{ name: "Córdoba", lat: -31.40648, lon: -64.18853 }],
  unit: "celsius",
};

export function ensureDir(): void {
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
