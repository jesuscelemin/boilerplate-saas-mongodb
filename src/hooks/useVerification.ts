import { useEffect, useState } from "react";
import { useVerificationStore } from "@/store/verification";

export const useVerification = () => {
  const store = useVerificationStore();
  const [cooldownTimer, setCooldownTimer] = useState(0);

  // Timer para el cooldown
  useEffect(() => {
    if (!store.cooldownExpiry) {
      setCooldownTimer(0);
      return;
    }

    const updateTimer = () => {
      const remaining = store.getRemainingCooldown();
      setCooldownTimer(remaining);

      if (remaining <= 0) {
        store.clearCooldown();
      }
    };

    updateTimer(); // primera actualización inmediata
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [store.cooldownExpiry, store]);

  // Función helper para enmascarar el email
  const getMaskedEmail = (email: string) => {
    if (!email) return "";
    const [localPart, domain] = email.split("@");
    if (localPart.length <= 2) return email;

    const maskedLocal =
      localPart[0] +
      "*".repeat(Math.max(localPart.length - 2, 0)) +
      localPart.slice(-1);

    return `${maskedLocal}@${domain}`;
  };

  return {
    // Estado
    email: store.email,
    isVerified: store.isVerified,
    verificationStep: store.verificationStep,
    type: store.type,
    otp: store.otp,
    canResendOtp: store.canResendOtp(),
    cooldownTimer,

    // Helpers
    maskedEmail: store.email ? getMaskedEmail(store.email) : null,
    hasEmail: !!store.email,

    // Acciones
    setEmail: store.setEmail,
    setVerificationSent: store.setVerificationSent,
    setVerified: store.setVerified,
    setExpired: store.setExpired,
    setCooldown: store.setCooldown,
    setType: store.setType,
    setOtp: store.setOtp,
    reset: store.reset,
  };
};
