import { getCities, getDefaultCity } from "../storage/citiesStorage";
import { printCityList } from "../presentation/output";

export async function listCities(): Promise<void> {
  const cities = await getCities();
  const defaultName = await getDefaultCity();
  await printCityList(cities, defaultName);
}
