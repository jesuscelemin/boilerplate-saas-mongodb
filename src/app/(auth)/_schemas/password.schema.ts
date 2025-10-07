import z from "zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

export const passwordSchema = z
  .string()
  .min(1, "La contraseña es obligatoria")
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .max(50, "La contraseña no puede superar los 50 caracteres")
  .regex(
    passwordRegex,
    "La contraseña debe incluir mayúsculas, minúsculas y números"
  );

export type PasswordValues = z.infer<typeof passwordSchema>;
