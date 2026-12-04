import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresá al menos 2 caracteres")
    .max(100, "El nombre es demasiado largo"),

  type: z.enum(["income", "expense"]),
});

export type CategoryFormData = z.infer<
  typeof categorySchema
>;