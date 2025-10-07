"use client";

import { useVerification } from "@/hooks/useVerification";
import AuthWrapper from "../_components/AuthWrapper";
import ResetPasswordForm from "../_components/ResetPasswordForm";

const ResetPassword = () => {
  const { email, otp } = useVerification();

  return (
    <>
      <AuthWrapper
        title="Restablecer contraseña"
        description="Escriba una nueva contraseña y confírmela para restablecerla"
        footerMode="return"
        linkHref="/sign-in"
        linkText="Volver al inicio de sesión"
      >
        <ResetPasswordForm email={email!} otp={otp!} />
      </AuthWrapper>
    </>
  );
};

export default ResetPassword;
