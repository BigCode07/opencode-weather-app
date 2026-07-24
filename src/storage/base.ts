import { join } from "path";
import { homedir } from "os";
import { mkdirSync } from "fs";
import type { CityCoords } from "../types/City";

export interface StorageData {
  default: string;
  cities: CityCoords[];
  unit: "celsius" | "fahrenheit";
}

let customDir: string | null = null;
let customFile: string | null = null;

export function setStoragePaths(dir: string, file: string): void {
  customDir = dir;
  customFile = file;
}

export function resetStoragePaths(): void {
  customDir = null;
  customFile = null;
}

export function getDir(): string {
  return customDir ?? join(homedir(), ".weather-cli");
}

export function getFile(): string {
  return customFile ?? join(getDir(), "cities.json");
}

export const defaultData: StorageData = {
  default: "Córdoba",
  cities: [{ name: "Córdoba", lat: -31.40648, lon: -64.18853 }],
  unit: "celsius",
};

export function ensureDir(): void {
  mkdirSync(getDir(), { recursive: true });
}

export async function load(): Promise<StorageData> {
  try {
    const file = Bun.file(getFile());
    if (await file.exists()) {
      return (await file.json()) as StorageData;
    }
  } catch {
    // archivo corrupto o inexistente
  }
  return JSON.parse(JSON.stringify(defaultData));
}

export async function save(data: StorageData): Promise<void> {
  ensureDir();
  await Bun.write(getFile(), JSON.stringify(data, null, 2));
}
