import { toggleUnit } from "../storage/settingsStorage";
import { printSuccess } from "../presentation/output";

export async function settingsFlow(): Promise<void> {
  const unit = await toggleUnit();
  printSuccess(`Unidad cambiada a ${unit.toUpperCase()}.`);
}
