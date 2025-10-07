import AuthWrapper from "../_components/AuthWrapper";
import ForgotPasswordForm from "../_components/ForgotPasswordForm";

const ForgotPassword = () => {
  return (
    <AuthWrapper
      title="¿Olvidaste tu contraseña?"
      description="No te preocupes te enviaremos un email para recuperarla"
      footerMode="return"
      linkText="Volver al inicio de sesión"
      linkHref="/sign-in"
    >
      <ForgotPasswordForm />
    </AuthWrapper>
  );
};
export default ForgotPassword;
