import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import db from "./db";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins/email-otp";
import { sendReactEmail } from "./email/resend";
import VerificationOtp from "./email/verification-otp-template";
import { nextCookies } from "better-auth/next-js";
import ResetPassword from "./email/reset-password-template";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "mongodb",
  }),
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 días
    updateAge: 60 * 60 * 24, // 1 día
  },
  socialProviders: {
    google: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    async sendResetPassword({ url, user }) {
      console.log(`Reset password URL generated for ${user.email}: ${url}`);
    },
  },
  plugins: [
    emailOTP({
      overrideDefaultEmailVerification: true,
      sendVerificationOnSignUp: true,
      otpLength: 6,
      expiresIn: 300,
      allowedAttempts: 3,
      async sendVerificationOTP({ email, type, otp }) {
        try {
          switch (type) {
            case "email-verification":
              await sendReactEmail(
                email,
                "Mensaje de verificación",
                VerificationOtp({ otp })
              );
              break;
            case "forget-password":
              await sendReactEmail(
                email,
                "Restablecer contraseña",
                ResetPassword({ otp })
              );
              break;

            default:
              break;
          }
        } catch (error) {
          console.error(`Error sending ${type} OTP email:`, error);
          throw error;
        }
      },
    }),
    nextCookies(),
  ],
});


