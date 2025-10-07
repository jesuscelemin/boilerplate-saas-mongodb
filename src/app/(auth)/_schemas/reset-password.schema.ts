import z from "zod";
import { passwordSchema } from "./password.schema";

export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    newPasswordConfirmation: z
      .string()
      .min(1, { message: "Por favor confirme la contraseña" }),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirmation, {
    message: "Las contraseñas no coinciden",
    path: ["newPasswordConfirmation"],
  });

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
