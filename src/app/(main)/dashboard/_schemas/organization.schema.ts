import z from "zod";

export const organizationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre es obligatorio")
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede superar los 50 caracteres"),
  slug: z
    .string()
    .trim()
    .min(1, "El slug es obligatorio")
    .min(2, "El slug debe tener al menos 2 caracteres")
    .max(50, "El slug no puede superar los 50 caracteres"),
});

export type OrganizationValues = z.infer<typeof organizationSchema>;
