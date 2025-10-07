import AuthWrapper from "../_components/AuthWrapper";
import SignUpForm from "../_components/SignUpForm";

const SignUp = () => {
  return (
    <AuthWrapper
      title="Crea tu nueva cuenta"
      description="Regístrate con tu correo o con tu red social preferida"
      showSocial
      authMode="signup"
      footerMode="auth"
      linkMessage="¿Ya tienes una cuenta?"
      linkText="Inicia sesión"
      linkHref="/sign-in"
    >
      <SignUpForm />
    </AuthWrapper>
  );
};
export default SignUp;
