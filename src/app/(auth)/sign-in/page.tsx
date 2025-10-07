import AuthWrapper from "../_components/AuthWrapper";
import SignInForm from "../_components/SignInForm";

const SignIn = () => {
  return (
    <AuthWrapper
      title="Bienvenido de nuevo"
      description="Accede con tu correo o con tu red social preferida"
      showSocial
      authMode="signin"
      footerMode="auth"
      linkMessage="Aún no tienes una cuenta?"
      linkText="Registrate"
      linkHref="/sign-up"
    >
      <SignInForm />
    </AuthWrapper>
  );
};
export default SignIn;
