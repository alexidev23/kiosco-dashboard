import {
  LayoutDashboard,
  Package,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export const navItems: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/ventas", label: "Ventas", icon: ShoppingCart },
  { to: "/productos", label: "Productos", icon: Package },
  { to: "/deposito", label: "Deposito", icon: Warehouse },
  { to: "/proveedores", label: "Proveedores", icon: Truck },
  { to: "/compras", label: "Compras", icon: ShoppingBag },
  { to: "/caja", label: "Caja", icon: Wallet },
  { to: "/reportes", label: "Reportes", icon: TrendingUp },
  { to: "/empleados", label: "Empleados", icon: Users },
  { to: "/auditoria", label: "Auditoria", icon: ShieldCheck },
  {
    to: "/asistente-ia",
    label: "Asistente IA",
    icon: Sparkles,
    badge: "Nuevo",
  },
];
