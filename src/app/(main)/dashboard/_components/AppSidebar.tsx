'use client'

import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import NavUser from "./NavUser";
import { User } from "@/generated/prisma";
import NavMain from "./NavMain";
import Link from "next/link";
import { InspectionPanelIcon } from "lucide-react";

type FlexibleUser = Omit<User, "image"> & {
  image?: string | null | undefined;
};

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  user: FlexibleUser;
}

const AppSidebar = ({ user, ...props }: AppSidebarProps) => {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/dashboard">
                <InspectionPanelIcon className="!size-5" />
                <span className="text-base font-semibold ml-2">Logo</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
        {/* NavProjects*/}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};
export default AppSidebar;
