"use server";

import { getCurrentUser } from "@/actions/get-current-user";
import db from "@/lib/db";

export async function getOrganizations() {
  try {
    const { currentUser } = await getCurrentUser();

    const members = await db.member.findMany({
      where: {
        userId: currentUser.id,
      },
      select: {
        organizationId: true,
      },
    });

    console.log(members);
    
    const organizationIds = members.map((m) => m.organizationId);

    if (organizationIds.length === 0) {
      return [];
    }
    const organizations = await db.organization.findMany({
      where: {
        id: { in: organizationIds },
      },
    });

    return organizations;
  } catch (error) {
    console.log("GET_ACCOUNT_USER_BY_ID", error);
    return []
  }
}
