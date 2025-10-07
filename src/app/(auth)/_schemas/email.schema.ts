import z from "zod";

export const emailSchema = z
  .email("El formato del email no es válido")
  .trim()
  .toLowerCase()
  .min(1, "El email es obligatorio");

export type EmailValues = z.infer<typeof emailSchema>;
