"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpValues } from "../_schemas/sign-up.schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { PasswordInput } from "./PasswordInput";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useVerification } from "@/hooks/useVerification";
import { authClient } from "@/lib/auth-client";
import { LoadingButton } from "@/components/common/LoadingButton";

const SignUpForm = () => {
  const [error, setError] = useState<string | null>(null);
  const { setEmail, setVerificationSent } = useVerification();
  const router = useRouter();

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirmation: "",
      acceptTerms: false,
    },
  });
  async function onSubmit({ name, email, password }: SignUpValues) {
    setError(null);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setError(error.message || "Error al crear la cuenta");
      } else {
        // Guardamos el email en el store de Zustand
        setEmail(email);
        setVerificationSent();
        toast.success(
          "Cuenta creada. Revisa tu email, te hemos enviado el código de verificación"
        );

        router.push("/otp-verification");
      }
    } catch (error) {
      setError("Error inesperado al crear la cuenta");
      console.error("SignUp error:", error);
    }
  }

  const loading = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="johndoe@email.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="new-password"
                  placeholder="Contraseña"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="passwordConfirmation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmar Contraseña</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="new-password"
                  placeholder="Confirmar contraseña"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="acceptTerms"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <div className="flex items-start space-x-2 mb-0">
                <FormControl>
                  <Checkbox
                    checked={!!field.value}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </FormControl>
                <span className="text-sm text-muted-foreground">
                  Acepto los{" "}
                  <a
                    href="/terminos"
                    className="text-primary hover:underline font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    términos y condiciones
                  </a>{" "}
                  y la{" "}
                  <a
                    href="/privacidad"
                    className="text-primary hover:underline font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    política de privacidad
                  </a>
                </span>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {error && (
          <div role="alert" className="text-sm text-red-600">
            {error}
          </div>
        )}

        <LoadingButton type="submit" className="w-full my-2" loading={loading}>
          Crear cuenta
        </LoadingButton>
      </form>
    </Form>
  );
};
export default SignUpForm;
