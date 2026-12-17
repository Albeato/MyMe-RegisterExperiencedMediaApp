import { Item, IItem } from "../models/item.model";
import { AppError } from "../utils/AppError";

export async function createItem(data: Partial<IItem>) {
  const current = data.progress?.current ?? 0;
  const total = data.progress?.total;

  // Regla: un ítem "planned" no puede tener progreso
  if (data.status === "planned" && current > 0) {
    throw new AppError("Un ítem 'planned' no puede tener progreso mayor a 0", 400);
  }

  // Regla: si está "completed" y hay total, el progreso se completa solo
  if (data.status === "completed" && total != null) {
    data.progress = { current: total, total };
  }

  return Item.create(data);
}