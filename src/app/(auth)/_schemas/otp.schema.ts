import { z } from "zod";

export const otpVerificationSchema = z.object({
  code: z
    .string()
    .length(6, "El código debe tener exactamente 6 dígitos")
    .regex(/^\d{6}$/, "El código debe contener unicamente números"),
});

export type OtpVerificationValues = z.infer<typeof otpVerificationSchema>;
