import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Ingresá un correo electrónico válido"),

  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(128, "La contraseña es demasiado larga"),
});

export const registerSchema = loginSchema
  .extend({
    name: z
      .string()
      .trim()
      .min(2, "Ingresá tu nombre")
      .max(100, "El nombre es demasiado largo"),

    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Las contraseñas no coinciden",
      path: ["confirmPassword"],
    }
  );

export type LoginFormData = z.infer<typeof loginSchema>;

export type RegisterFormData = z.infer<
  typeof registerSchema
>;