"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

import { toast } from "sonner";
import { LoadingButton } from "@/components/common/LoadingButton";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { useVerification } from "@/hooks/useVerification";
import {
  otpVerificationSchema,
  OtpVerificationValues,
} from "../_schemas/otp.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import { authClient } from "@/lib/auth-client";

const OtpVerificationForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [resendLoading, setResendLoading] = useState(false);

  const router = useRouter();
  const {
    email,
    type,
    hasEmail,
    maskedEmail,
    canResendOtp,
    cooldownTimer,
    setVerificationSent,
    setVerified,
    setExpired,
    setOtp,
  } = useVerification();

  const form = useForm<OtpVerificationValues>({
    resolver: zodResolver(otpVerificationSchema),
    mode: "onBlur",
    defaultValues: {
      code: "",
    },
  });

  // Redirigir si no hay email en el store según el tipo
  useEffect(() => {
    if (!hasEmail) {
      toast.error(
        "No se encontró información de verificación. Redirigiendo..."
      );
      if (type === "sign-up") {
        router.replace("/sign-up");
      } else if (type === "reset-password") {
        router.replace("/forgot-password");
      } else {
        router.replace("/");
      }
    }
  }, [hasEmail, router, type]);

  const onSubmit = useCallback(
    async (data: OtpVerificationValues) => {
      if (!data.code || data.code.length !== 6) {
        setError("Por favor ingresa el código completo de 6 dígitos");
        return;
      }

      if (!email) {
        setError("Email no encontrado");
        return;
      }

      setError(null);

      try {
        const verificationResult =
          await authClient.emailOtp.checkVerificationOtp({
            email,
            otp: data.code,
            type: type === "sign-up" ? "email-verification" : "forget-password",
          });

        if (verificationResult.error) {
          setError(
            verificationResult.error.message || "Código inválido o expirado"
          );
          return;
        }

        if (type === "sign-up") {
          const result = await authClient.emailOtp.verifyEmail({
            email,
            otp: data.code,
          });

          if (result.error) {
            const errorMessage =
              result.error.message || "Código inválido o expirado";
            setError(errorMessage);
            form.setError("code", {
              type: "manual",
              message: errorMessage,
            });

            if (
              result.error.message?.includes("expirado") ||
              result.error.message?.includes("expired")
            ) {
              setExpired();
            }
          } else {
            toast.success("Email verificado correctamente");
            setVerified();
            form.reset();
            router.replace("/dashboard");
          }
        } else if (type === "reset-password") {
          const result = await authClient.forgetPassword({
            email,
          });

          if (result.error) {
            const errorMessage =
              result.error?.message || "Código inválido o expirado";
            setError(errorMessage);
            form.setError("code", {
              type: "manual",
              message: errorMessage,
            });

            if (
              result.error?.message?.includes("expirado") ||
              result.error?.message?.includes("expired")
            ) {
              setExpired();
            }
          } else {
            toast.success("Código verificado, procede a cambiar tu contraseña");
            setVerified();
            form.reset();
            setOtp(data.code);
            router.replace("/reset-password");
          }
        }
      } catch (error) {
        console.error("Error verificando OTP:", error);
        const errorMessage =
          "Error al verificar el código. Inténtalo nuevamente.";
        setError(errorMessage);
        form.setError("code", {
          type: "manual",
          message: errorMessage,
        });
      }
    },
    [email, form, router, setVerified, setExpired, type, setOtp]
  );

  const handleResendCode = useCallback(async () => {
    if (!email || !canResendOtp || resendLoading) return;

    setResendLoading(true);
    setError(null);
    form.clearErrors();

    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email,
        type: type === "sign-up" ? "email-verification" : "forget-password",
      });

      if (result.error) {
        const errorMessage = result.error.message || "Error al reenviar código";
        setError(errorMessage);
        toast.error(errorMessage);
      } else {
        toast.success("Código reenviado a tu email");
        setVerificationSent();
        form.setValue("code", "");
      }
    } catch (error) {
      console.error("Error reenviando código:", error);
      const errorMessage = "Error al reenviar código. Inténtalo nuevamente.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setResendLoading(false);
    }
  }, [email, canResendOtp, resendLoading, form, setVerificationSent, type]);

  const loading = form.formState.isSubmitting;
  const codeValue = form.watch("code");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Código enviado a: <span className="font-medium">{maskedEmail}</span>
          </p>
        </div>

        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="block text-sm font-medium text-center">
                Código de verificación
              </FormLabel>
              <FormControl>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(value);
                      if (error) setError(null);
                      if (form.formState.errors.code) {
                        form.clearErrors("code");
                      }
                      if (value.length === 6) {
                        form.handleSubmit(onSubmit)();
                      }
                    }}
                    onBlur={field.onBlur}
                    disabled={loading}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </FormControl>
            </FormItem>
          )}
        />

        {error === "Invalid OTP" && (
          <div role="alert" className="text-sm text-destructive text-center">
            Código no válido
          </div>
        )}

        <LoadingButton
          type="submit"
          className="w-full"
          loading={loading}
          disabled={loading || !codeValue || codeValue.length !== 6}
        >
          Verificar código
        </LoadingButton>

        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            ¿No recibiste el código?
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResendCode}
            disabled={!canResendOtp || resendLoading || loading}
          >
            {resendLoading
              ? "Reenviando..."
              : cooldownTimer > 0
                ? `Reenviar en ${cooldownTimer}s`
                : "Reenviar código"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default OtpVerificationForm;
