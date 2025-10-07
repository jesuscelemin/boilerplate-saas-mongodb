"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  forgotPasswordSchema,
  ForgotPasswordValues,
} from "../_schemas/forgot-password.schema";
import { LoadingButton } from "@/components/common/LoadingButton";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useVerification } from "@/hooks/useVerification";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const ForgotPasswordForm = () => {
  const [error, setError] = useState<string | null>(null);
  const { setEmail, setVerificationSent, setType } = useVerification();
  const router = useRouter();

  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit({ email }: ForgotPasswordValues) {
    setError(null);

    const { error } = await authClient.forgetPassword.emailOtp({
      email,
    });

    if (error) {
      setError(error.message || "Error al enviar el código de verificación");
    } else {
      setEmail(email);
      setType("reset-password");
      setVerificationSent();
      toast.success("Código de verificación enviado a tu email");

      router.push("/otp-verification");
    }
  }

  const loading = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Introduce tu email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="tu@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {error && (
          <div role="alert" className="text-sm text-red-600">
            {error}
          </div>
        )}

        <LoadingButton type="submit" className="w-full" loading={loading}>
          {loading ? "Enviando..." : "Restablecer contraseña"}
        </LoadingButton>
      </form>
    </Form>
  );
};
export default ForgotPasswordForm;
