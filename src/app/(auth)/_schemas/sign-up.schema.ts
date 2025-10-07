import z from "zod";
import { passwordSchema } from "./password.schema";
import { emailSchema } from "./email.schema";

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "El nombre es obligatorio")
      .min(2, "El nombre debe tener al menos 2 caracteres")
      .max(50, "El nombre no puede superar los 50 caracteres"),

    email: emailSchema,
    password: passwordSchema,
    passwordConfirmation: z
      .string()
      .min(1, { message: "Por favor confirme la contraseña" }),

    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "Debes aceptar los términos",
    }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "Las contraseñas no coinciden",
    path: ["passwordConfirmation"],
  });

export type SignUpValues = z.infer<typeof signUpSchema>;
