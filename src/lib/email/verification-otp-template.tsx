import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface VerificationOtpProps {
  otp: string;
}

export default function VerificationOtp({ otp }: VerificationOtpProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Preview>Email de verificación</Preview>
        <Container style={container}>
          <Section style={coverSection}>
            <Section style={logoSection}>
              <Text style={logoText}>Logo</Text>
            </Section>
            <Section style={upperSection}>
              <Heading style={h1}>Verifica tu correo electrónico</Heading>
              <Text style={mainText}>
                Gracias por inicial el proceso de creación de una nueva cuenta con nosotros. Queremos asegurarnos de que sea usted, para ello, ingrese el siguiente código de verificación cuando se le solicite. Si no desea crear una cuenta, puede ignorar este mensaje.
              </Text>
              <Section style={verificationSection}>
                <Text style={verifyText}>Código de Verificación</Text>

                <Text style={codeText}>{otp}</Text>
                <Text style={validityText}>
                  (Este código es valido durante 10 minutos)
                </Text>
              </Section>
            </Section>
            <Hr />
            <Section style={lowerSection}>
              <Text style={cautionText}>
                Nunca le enviaremos un correo electrónico para solicitarle que revele o verifique su contraseña, tarjeta de crédito o número de cuenta bancaria.
              </Text>
            </Section>
          </Section>
          <Text style={footerText}>
            Este mensaje esta producido y distribuido por Jcs Web Services,
            Madrid, España, ©2025, JCS Web
            Todos los derechos reservados. Jcs es una marca registrada
            de{" "}
            <Link href="#" target="_blank" style={link}>
              JesusCelemin.com
            </Link>
            , consulte nuestra{" "}
            <Link href="#" target="_blank" style={link}>
              política de privacidad
            </Link>
            .
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#fff",
  color: "#212121",
};

const container = {
  padding: "20px",
  margin: "0 auto",
  backgroundColor: "#eee",
};

const h1 = {
  color: "#333",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  fontSize: "20px",
  fontWeight: "bold",
  marginBottom: "15px",
};

const link = {
  color: "#2754C5",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  fontSize: "14px",
  textDecoration: "underline",
};

const text = {
  color: "#333",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  fontSize: "14px",
  margin: "24px 0",
};

const logoSection = {
  backgroundColor: "#252f3d",
  display: "flex",
  padding: "20px 0",
  alignItems: "center",
  justifyContent: "center",
};

const coverSection = { backgroundColor: "#fff" };

const upperSection = { padding: "25px 35px" };

const lowerSection = { padding: "25px 35px" };

const logoText = {
  ...text,
  color: "#fff",
  fontSize: "32px",
  fontWeight: "bold",
  textAlign: "center" as const,
};

const footerText = {
  ...text,
  fontSize: "12px",
  padding: "0 20px",
};

const verifyText = {
  ...text,
  margin: 0,
  fontWeight: "bold",
  textAlign: "center" as const,
};

const codeText = {
  ...text,
  fontWeight: "bold",
  fontSize: "36px",
  margin: "10px 0",
  textAlign: "center" as const,
};

const validityText = {
  ...text,
  margin: "0px",
  textAlign: "center" as const,
};

const verificationSection = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const mainText = { ...text, marginBottom: "14px" };

const cautionText = { ...text, margin: "0px" };
