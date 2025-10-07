"use client";

import { Button } from "@/components/ui/button";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import { cn } from "@/lib/utils";

import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

type AuthMode = "signin" | "signup";

interface AuthSocialProps {
  mode: AuthMode;
  callbackUrl?: string;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_LOGIN_REDIRECT = "/dashboard";

const AuthSocial = ({
  mode,
  callbackUrl,
  disabled = false,
  className,
}: AuthSocialProps) => {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const textConfig = {
    signin: {
      google: { full: "Continúa con Google", short: "Google" },
      github: { full: "Continúa con GitHub", short: "GitHub" },
    },
    signup: {
      google: { full: "Regístrate con Google", short: "Google" },
      github: { full: "Regístrate con GitHub", short: "GitHub" },
    },
  } as const;

  const handleSocialAuth = async (provider: "google" | "github") => {
    if (disabled || isLoading) return;

    try {
      setIsLoading(provider);

      const { error } = await authClient.signIn.social({
        provider,
        callbackURL: callbackUrl ?? DEFAULT_LOGIN_REDIRECT,
      });

      if (error) {
        toast.error(error.message || "Error en la autenticación");
      }
    } catch (error) {
      toast.error(`Error al conectar con ${provider}`);
      console.error(`Auth error with ${provider}:`, error);
    } finally {
      setIsLoading(null);
    }
  };

  const isProviderLoading = (provider: string) => isLoading === provider;
  const isAnyLoading = isLoading !== null;

  const getButtonText = (provider: "google" | "github") => {
    if (isProviderLoading(provider)) {
      return {
        mobile: "Cargando...",
        desktop: "Cargando...",
      };
    }
    return {
      mobile: textConfig[mode][provider].short,
      desktop: textConfig[mode][provider].full,
    };
  };

  return (
    <div className={cn("space-y-4 w-full", className)}>
      {/* Divisor responsive */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs font-medium">
          <span className="bg-card px-3">
            {mode === "signin" ? "O, continúa con" : "O, regístrate con"}
          </span>
        </div>
      </div>

      {/* Botones sociales responsive */}
      <div className="flex flex-row sm:flex-col gap-3 w-full">
        <Button
          variant="outline"
          size="default"
          className={cn(
            "flex-1 h-10 transition-all duration-200",
            "hover:bg-accent hover:text-accent-foreground",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isProviderLoading("google") && "cursor-wait"
          )}
          onClick={() => handleSocialAuth("google")}
          disabled={disabled || isAnyLoading}
          aria-label={`${
            mode === "signin" ? "Iniciar sesión" : "Registrarse"
          } con Google`}
        >
          <FcGoogle
            className={cn(
              "size-5 flex-shrink-0",
              "mr-2 sm:mr-2",
              isProviderLoading("google") && "animate-pulse"
            )}
          />

          <span className="sm:hidden">{getButtonText("google").mobile}</span>
          <span className="hidden sm:inline">
            {getButtonText("google").desktop}
          </span>
        </Button>

        <Button
          variant="outline"
          size="default"
          className={cn(
            "flex-1 h-10 transition-all duration-200",
            "hover:bg-accent hover:text-accent-foreground",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isProviderLoading("github") && "cursor-wait"
          )}
          onClick={() => handleSocialAuth("github")}
          disabled={disabled || isAnyLoading}
          aria-label={`${
            mode === "signin" ? "Iniciar sesión" : "Registrarse"
          } con GitHub`}
        >
          <FaGithub
            className={cn(
              "size-5 flex-shrink-0 !text-black dark:!text-white",
              "mr-2 sm:mr-2",
              isProviderLoading("github") && "animate-pulse"
            )}
          />

          <span className="sm:hidden">{getButtonText("github").mobile}</span>
          <span className="hidden sm:inline">
            {getButtonText("github").desktop}
          </span>
        </Button>
      </div>
    </div>
  );
};

export default AuthSocial;
