import { load, save } from "./base";
import type { CityCoords } from "../types/City";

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
