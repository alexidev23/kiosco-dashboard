import { AppLayout } from "@/layouts/AppLayout";
import { AsistenteIAPage } from "@/pages/AsistentIAPage";
import { AuditoriaPage } from "@/pages/AuditoriaPage";
import { CajaPage } from "@/pages/CajaPage";
import { ComprasPage } from "@/pages/ComprasPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { DepositoPage } from "@/pages/DepositoPage";
import { EmpleadosPage } from "@/pages/EmpleadosPage";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProductosPage } from "@/pages/ProductosPage";
import { ProveedoresPage } from "@/pages/ProveedoresPage";
import { ReportesPage } from "@/pages/ReportesPage";
import { VentasPage } from "@/pages/VentasPage";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "ventas", element: <VentasPage /> },
      { path: "productos", element: <ProductosPage /> },
      { path: "deposito", element: <DepositoPage /> },
      { path: "proveedores", element: <ProveedoresPage /> },
      { path: "compras", element: <ComprasPage /> },
      { path: "caja", element: <CajaPage /> },
      { path: "reportes", element: <ReportesPage /> },
      { path: "empleados", element: <EmpleadosPage /> },
      { path: "auditoria", element: <AuditoriaPage /> },
      { path: "asistente-ia", element: <AsistenteIAPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
