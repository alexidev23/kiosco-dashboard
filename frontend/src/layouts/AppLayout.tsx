import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppHeader } from "./AppHeader";
import { Outlet } from "react-router";
import { AppSidebar } from "./AppSidebar";

export function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <div className="flex-1 p-gutter lg:p-gutter-desktop">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
