"use server";

import { redirect } from "next/navigation";
import { getServerSession } from "./get-server-session";
import db from "@/lib/db";

export async function getCurrentUser() {
  const session = await getServerSession();

  if (!session) redirect("/sign-in");

  const user = session.user;

  const currentUser = await db.user.findFirst({
    where: {
      id: user.id,
    },
  });

  if (!currentUser) redirect("/sign-in");

  return {
    ...session,
    currentUser,
  };
}
