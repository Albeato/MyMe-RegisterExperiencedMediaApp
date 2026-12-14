import { Schema, model, InferSchemaType } from "mongoose";

export const ITEM_TYPES = [
  "series", "anime", "visual_novel", "movie", "game",
  "book", "video", "podcast", "other",
] as const;

export const ITEM_STATUSES = [
  "planned", "in_progress", "completed", "on_hold", "dropped",
] as const;

const itemSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "El título es obligatorio"],
      trim: true,
      minlength: 1,
      maxlength: 150,
    },
    type: { 
        type: String, enum: ITEM_TYPES, required: [true, "El tipo es obligatorio"] 
    },
    status: { 
        type: String, enum: ITEM_STATUSES, default: "planned" 
    },
    progress: {
        current: { 
            type: Number, default: 0, min: 0
        },
        total: { 
            type: Number, min: 0
        },
    },
    rating: { 
        type: Number, min: 0, max: 10 
    },
    notes: { 
        type: String, trim: true, maxlength: 3400 
    },
    tags: {
      type: [String],
      default: [],
      set: (values: string[]) =>
        [...new Set(values.map((t) => t.trim().toLowerCase()))],
    },
    platform: { 
        type: String, trim: true
    },
    startedAt: Date,
    finishedAt: Date,
    coverUrl: { 
        type: String, trim: true 
    }, // solo visual
    link: { 
        type: String, trim: true
    },     // funcional: dónde verlo/leerlo
    owner: { 
        type: Schema.Types.ObjectId, ref: "User" }, // se vuelve obligatorio en la fase de usuarios
  },
  { timestamps: true }
);

// Reglas que involucran varios campos a la vez
itemSchema.pre("validate", function () {
  const { current, total } = this.progress ?? {};
  if (total != null && current != null && current > total) {
    this.invalidate("progress.current", "El progreso no puede superar el total");
  }
  if (this.startedAt && this.finishedAt && this.finishedAt < this.startedAt) {
    this.invalidate("finishedAt", "La fecha de fin no puede ser anterior a la de inicio");
  }
});

export type IItem = InferSchemaType<typeof itemSchema>;
export const Item = model("Item", itemSchema);