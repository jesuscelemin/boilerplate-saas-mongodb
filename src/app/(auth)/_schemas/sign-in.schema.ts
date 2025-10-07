import z from "zod";
import { passwordSchema } from "./password.schema";
import { emailSchema } from "./email.schema";

export const signinSchema = z.strictObject({
  email: emailSchema,
  password: passwordSchema,
  rememberMe: z.boolean().optional(),
  code: z.optional(z.string()),
});

export type SignInValues = z.infer<typeof signinSchema>;
