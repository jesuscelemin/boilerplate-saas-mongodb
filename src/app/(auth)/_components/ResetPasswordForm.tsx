"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  resetPasswordSchema,
  ResetPasswordValues,
} from "../_schemas/reset-password.schema";
import { LoadingButton } from "@/components/common/LoadingButton";
import { PasswordInput } from "./PasswordInput";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

interface ResetPasswordFormProps {
  otp: string
  email: string
}


const ResetPasswordForm = ({otp, email}: ResetPasswordFormProps) => {
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);


  const router = useRouter();

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: "", newPasswordConfirmation: "" },
  });

  async function onSubmit({ newPassword }: ResetPasswordValues) {
    setSuccess(null);
    setError(null);

    const { error } = await authClient.emailOtp.resetPassword({
      email,
      otp,
      password: newPassword
    });

    if (error) {
      setError(error.message || "Algo salió mal");
    } else {
      setSuccess(
        "La contraseña se ha restablacido exitosamente, ahora ya puedes volver a iniciar sesión."
      );
      setTimeout(() => router.push("/sign-in"), 3000);
      form.reset();
    }
  }

  const loading = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="newPassword"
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
          name="newPasswordConfirmation"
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

        {success && (
          <div role="status" className="text-sm text-green-600">
            {success}
          </div>
        )}

        {error && (
          <div role="alert" className="text-sm text-red-600">
            {error}
          </div>
        )}

        <LoadingButton type="submit" className="w-full my-2" loading={loading}>
          Restablecer contraseña
        </LoadingButton>
      </form>
    </Form>
  );
};
export default ResetPasswordForm;
