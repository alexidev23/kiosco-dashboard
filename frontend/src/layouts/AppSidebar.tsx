import { NavLink, useMatch } from "react-router";
import { Store } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { navItems, type NavItem } from "@/app/navigation";
import { cn } from "@/lib/utils";

function SidebarNavItem({ to, label, icon: Icon, badge }: NavItem) {
  const activa = useMatch({ path: to, end: to === "/" }) !== null;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={activa}
        tooltip={label}
        render={<NavLink to={to} end={to === "/"} />}
        className={cn(
          "text-label-lg",
          activa &&
            "bg-sidebar-primary! text-sidebar-primary-foreground! hover:bg-sidebar-primary! hover:text-sidebar-primary-foreground!",
        )}
      >
        <Icon aria-hidden="true" />
        <span>{label}</span>
      </SidebarMenuButton>
      {badge && (
        <SidebarMenuBadge
          className={cn(activa && "text-sidebar-primary-foreground!")}
        >
          {badge}
        </SidebarMenuBadge>
      )}
    </SidebarMenuItem>
  );
}

function SidebarBrand() {
  const { state, isMobile } = useSidebar();
  const colapsado = state === "collapsed" && !isMobile;

  return (
    <div className="flex items-center gap-space-sm">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Store className="size-5" aria-hidden="true" />
      </div>

      {!colapsado && (
        <div className="flex min-w-0 flex-col">
          <span className="text-headline-sm leading-none text-primary">
            KioscoPro
          </span>
          <span className="truncate text-label-sm text-muted-foreground">
            Gestión Comercial
          </span>
        </div>
      )}
    </div>
  );
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarBrand />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <nav aria-label="Principal">
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarNavItem key={item.to} {...item} />
                ))}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
