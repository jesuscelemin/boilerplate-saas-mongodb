"use client";

import { useVerification } from "@/hooks/useVerification";
import AuthWrapper from "../_components/AuthWrapper";
import OtpVerificationForm from "../_components/OtpVerificationForm";

const OtpVerification = () => {
  const { type } = useVerification();
  const title =
    type === "sign-up" ? "Verifica tu email" : "Recupera tu contraseña";
  const description =
    type === "sign-up" ? "verificar tu cuenta." : "recuperar tu contraseña";

  return (
    <AuthWrapper
      title={title}
      description={`Hemos enviado un código de 6 dígitos a tu email. Escríbelo aquí para ${description}`}
    >
      <OtpVerificationForm />
    </AuthWrapper>
  );
};
export default OtpVerification;
