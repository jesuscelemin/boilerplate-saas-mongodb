'use server'

import db from "@/lib/db";

export async function getActiveOrganization(userId: string) {
  const memberUser = await db.member.findFirst({
    where: {
      userId
    }
  })

  if (!memberUser) return null

  const activeOrganization = await db.organization.findFirst({
    where: {
      id: memberUser.organizationId,
    },
  });

  return activeOrganization
}
