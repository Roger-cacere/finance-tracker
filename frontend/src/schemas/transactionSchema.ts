import { z } from "zod";

export const transactionSchema = z.object({
  category_type: z.enum(["income", "expense"]),

  category_id: z
    .string()
    .regex(
      /^[1-9]\d*$/,
      "Seleccioná una categoría"
    ),

  amount: z
    .string()
    .trim()
    .regex(
      /^\d{1,12}(\.\d{1,2})?$/,
      "Ingresá un importe válido con hasta 2 decimales"
    )
    .refine(
      (amount) => Number(amount) > 0,
      "El importe debe ser mayor a cero"
    ),

  description: z
    .string()
    .trim()
    .max(255, "La descripción es demasiado larga"),

  date: z.iso.date("Seleccioná una fecha válida"),
});

export type TransactionFormData = z.infer<
  typeof transactionSchema
>;