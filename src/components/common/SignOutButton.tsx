"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/button";

const SignOutButton = () => {
  const router = useRouter();

  async function handleSignOut() {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(error.message || "Algo salió mal");
    } else {
      toast.success("Sesión cerrada con éxito");
      router.push("/sign-in");
    }
  }
  return (
    <Button
      variant="link"
      onClick={handleSignOut}
      className="m-0! p-0! text-foreground hover:text-primary"
    >
      <LogOut />
      Cerrar sesión
    </Button>
  );
};
export default SignOutButton;
