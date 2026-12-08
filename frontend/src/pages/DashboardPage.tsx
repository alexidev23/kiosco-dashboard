import { useState } from "react";
import { CircleCheck, Download, ShoppingCart, X } from "lucide-react";
import { useNavigate } from "react-router";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { AsistenteResumen } from "@/features/dashboard/components/AsistenteResumen";
import { KpiRow } from "@/features/dashboard/components/KpiRow";
import {
  OrdenCompraSheet,
  type PedidoNuevo,
} from "@/features/dashboard/components/OrdenCompraSheet";
import { StockBajoTable } from "@/features/dashboard/components/StockBajoTable";
import { TopProductos } from "@/features/dashboard/components/TopProductos";
import { VentasChart } from "@/features/dashboard/components/VentasChart";
import {
  resumenMock,
  type ProductoStockBajo,
} from "@/features/dashboard/mock-data";
import { formatearFecha } from "@/lib/format";

export function DashboardPage() {
  const navigate = useNavigate();
  const hoy = formatearFecha(new Date());

  const [productoAPedir, setProductoAPedir] =
    useState<ProductoStockBajo | null>(null);
  const [panelAbierto, setPanelAbierto] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);

  const abrirPedido = (producto: ProductoStockBajo) => {
    setProductoAPedir(producto);
    setPanelAbierto(true);
  };

  const confirmarPedido = (pedido: PedidoNuevo) => {
    if (!productoAPedir) return;
    setPanelAbierto(false);
    setAviso(
      `Orden enviada a ${productoAPedir.proveedor}: ${pedido.cantidad} u. de ${productoAPedir.nombre}.`,
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-space-lg">
      <PageHeader
        categoria="Panel de control"
        seccion="Resumen general"
        titulo="Resumen"
        descripcion={`Métricas en tiempo real, alertas de inventario y sugerencias automáticas de pedidos al ${hoy}.`}
        acciones={
          <>
            <Button
              variant="outline"
              type="button"
              className="h-10 px-space-md"
            >
              <Download aria-hidden="true" />
              Exportar cierre
            </Button>
            <Button
              type="button"
              className="h-10 px-space-md hover:bg-primary-hover"
              onClick={() => navigate("/ventas")}
            >
              <ShoppingCart aria-hidden="true" />
              Nueva venta rápida (F2)
            </Button>
          </>
        }
      />

      <KpiRow resumen={resumenMock} />

      <div className="grid grid-cols-1 gap-space-md lg:grid-cols-12">
        <VentasChart className="lg:col-span-7" />
        <TopProductos className="lg:col-span-5" />
      </div>

      {aviso && (
        <div
          role="status"
          className="flex items-start justify-between gap-space-sm rounded-xl bg-success-soft px-space-md py-space-sm text-body-md text-success-soft-foreground"
        >
          <p className="flex items-start gap-space-xs">
            <CircleCheck
              className="mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            {aviso}
          </p>
          <button
            type="button"
            aria-label="Cerrar aviso"
            className="rounded-md p-1 outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setAviso(null)}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-space-md xl:grid-cols-12">
        <StockBajoTable className="xl:col-span-8" onPedir={abrirPedido} />
        <AsistenteResumen className="xl:col-span-4" />
      </div>

      <OrdenCompraSheet
        producto={productoAPedir}
        abierto={panelAbierto}
        onCerrar={() => setPanelAbierto(false)}
        onConfirmar={confirmarPedido}
      />
    </div>
  );
}
