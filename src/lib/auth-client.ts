import { createAuthClient } from "better-auth/client";
import {
  emailOTPClient,
  inferAdditionalFields,
} from "better-auth/client/plugins";
import { nextCookies } from "better-auth/next-js";
import { auth } from "./auth";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<typeof auth>(),
    nextCookies(),
    emailOTPClient(),
  ],
});

export const {
  signIn,
  signUp,
  signOut,
  getSession,
  useSession,
  revokeSession,
  revokeSessions,
  revokeOtherSessions,
  resetPassword,
  forgetPassword,
  requestPasswordReset,
  verifyEmail,
  emailOtp,
  sendVerificationEmail,
} = authClient;
