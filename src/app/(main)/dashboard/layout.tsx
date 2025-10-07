import { getCurrentUser } from "@/actions/get-current-user";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import AppSidebar from "./_components/AppSidebar";
import SiteHeader from "./_components/SiteHeader";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await getCurrentUser();

  return (
    <SidebarProvider>
      <AppSidebar user={user} variant="sidebar"/>
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-col gap-4 p-4 pt-0">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
