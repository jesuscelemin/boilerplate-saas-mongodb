import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type VerificationType = "sign-up" | "reset-password" | "two-factor";

interface VerificationState {
  email: string | null;
  isVerified: boolean;
  verificationStep: "idle" | "pending" | "sent" | "verified" | "expired";
  lastOtpSent: number | null;
  cooldownExpiry: number | null;
  type: VerificationType | null;
  otp: string | null;
}

interface VerificationActions {
  setEmail: (email: string) => void;
  setType: (type: VerificationType) => void;
  setOtp: (otp: string) => void;
  setVerificationSent: () => void;
  setVerified: () => void;
  setExpired: () => void;
  setCooldown: (seconds: number) => void;
  clearCooldown: () => void;
  reset: () => void;
  canResendOtp: () => boolean;
  getRemainingCooldown: () => number;
}

type VerificationStore = VerificationState & VerificationActions;

const initialState: VerificationState = {
  email: null,
  isVerified: false,
  verificationStep: "idle",
  lastOtpSent: null,
  cooldownExpiry: null,
  type: "sign-up",
  otp: null,
};

export const useVerificationStore = create<VerificationStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setEmail: (email) =>
        set({
          email,
          verificationStep: "pending",
          isVerified: false,
        }),

      setType: (type) => set({ type }),

      setOtp: (otp) => set({ otp }),

      setVerificationSent: () => {
        const now = Date.now();
        set({
          verificationStep: "sent",
          lastOtpSent: now,
          cooldownExpiry: now + 60 * 1000, // 60 segundos
        });
      },

      setVerified: () =>
        set({
          isVerified: true,
          verificationStep: "verified",
          cooldownExpiry: null,
        }),

      setExpired: () =>
        set({
          verificationStep: "expired",
          cooldownExpiry: null,
        }),

      setCooldown: (seconds) => {
        const now = Date.now();
        set({ cooldownExpiry: now + seconds * 1000 });
      },

      clearCooldown: () => set({ cooldownExpiry: null }),

      reset: () => set(initialState),

      canResendOtp: () => {
        const { cooldownExpiry } = get();
        if (!cooldownExpiry) return true;
        return Date.now() > cooldownExpiry;
      },

      getRemainingCooldown: () => {
        const { cooldownExpiry } = get();
        if (!cooldownExpiry) return 0;
        const remaining = Math.ceil((cooldownExpiry - Date.now()) / 1000);
        return remaining > 0 ? remaining : 0;
      },
    }),
    {
      name: "verification-storage",
      storage: createJSONStorage(() => sessionStorage),
      // Solo persistir datos esenciales por seguridad
      partialize: (state) => ({
        email: state.email,
        verificationStep: state.verificationStep,
        cooldownExpiry: state.cooldownExpiry,
        type: state.type,
        otp: state.otp,
      }),
    }
  )
);
