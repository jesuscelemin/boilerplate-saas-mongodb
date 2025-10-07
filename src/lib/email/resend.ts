import { Resend } from "resend";
import { ReactElement } from "react";

export const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";

interface BaseEmailOptions {
  to: string;
  subject: string;
}

interface EmailWithText extends BaseEmailOptions {
  text: string;
  html?: string;
}

interface EmailWithHtml extends BaseEmailOptions {
  html: string;
  text: string;
}

interface EmailWithReact extends BaseEmailOptions {
  react: ReactElement;
  text?: string;
}

type SendEmailOptions = EmailWithText | EmailWithHtml | EmailWithReact;

export async function sendEmail(options: SendEmailOptions) {
  try {
    const { subject } = options;

    console.log(options);
    const safeRecipient = "jesuscelemin.s@gmail.com"; // Solo para pruebas

    // Crear el payload base
    const basePayload = {
      from: fromEmail,
      to: safeRecipient,
      subject,
    };

    // Agregar contenido según el tipo
    let emailPayload;
    if ("react" in options) {
      emailPayload = {
        ...basePayload,
        react: options.react,
        ...(options.text && { text: options.text }),
      };
    } else if ("html" in options) {
      emailPayload = {
        ...basePayload,
        html: options.html,
        text: options.text || "",
      };
    } else {
      emailPayload = {
        ...basePayload,
        text: options.text,
      };
    }

    const { data, error } = await resend.emails.send(emailPayload);

    if (error) {
      console.error("Error enviando email:", error);
      throw new Error(`Error al enviar el email: ${error.message || error}`);
    }

    console.log("Email enviado exitosamente:", data);
    return data;
  } catch (error) {
    console.error("Error enviando el email:", error);
    throw error;
  }
}

// Función de conveniencia para enviar emails con componentes React
export async function sendReactEmail(
  to: string,
  subject: string,
  reactComponent: ReactElement,
  text?: string
) {
  return sendEmail({
    to,
    subject,
    react: reactComponent,
    text,
  });
}
