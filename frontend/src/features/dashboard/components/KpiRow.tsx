import { formatearPesos } from "@/lib/format";
import type { ResumenDia } from "../mock-data";
import { KpiCard } from "./KpiCard";
import { ArrowRight, Package, Receipt, TrendingUp, Wallet } from "lucide-react";
import { VariacionPill } from "@/components/VariacionPill";
import { Pill } from "@/components/Pill";
import { Link } from "react-router";

type Props = { resumen: ResumenDia };

export function KpiRow({ resumen }: Props) {
  const { ventasHoy, gananciaHoy, stock, caja } = resumen;

  return (
    <section
      aria-label="Indicadores del dia"
      className="grid grid-cols-1 gap-space-md sm:grid-cols-2 xl:grid-cols-4"
    >
      <KpiCard
        titulo="Ventas de hoy"
        valor={formatearPesos(ventasHoy.total)}
        icono={Receipt}
        tono="primary"
      >
        <div className="flex flex-wrap items-center gap-space-xs">
          <VariacionPill valor={ventasHoy.variacionVsAyer} />
          <span className="text-body-sm text-muted-foreground">
            vs dia anterior
          </span>
        </div>
        <p className="truncate text-body-sm text-muted-foreground">
          {ventasHoy.tickets} tickets emitidos • Promedio{" "}
          {formatearPesos(ventasHoy.ticketPromedio)}
        </p>
      </KpiCard>

      <KpiCard
        titulo="Ganancia estimada de hoy"
        valor={formatearPesos(gananciaHoy.total)}
        icono={TrendingUp}
        tono="success"
      >
        <div className="flex flex-wrap items-center gap-space-xs">
          <Pill tono="success" className="text-xs">
            Margen bruto: {gananciaHoy.margenBruto}%
          </Pill>
          <VariacionPill valor={gananciaHoy.variacionVsSemanaPasada} />
          <span className="text-body-sm text-muted-foreground">
            vs sem. pasada
          </span>
        </div>
        <p className="text-body-sm text-muted-foreground">{gananciaHoy.nota}</p>
      </KpiCard>

      <KpiCard
        titulo="Stock bajo / critico"
        valor={`${stock.productosEnAlerta} productos`}
        icono={Package}
        tono="warning"
      >
        <div>
          <Pill tono="warning">
            <span
              className="size-1.5 rounded-full bg-warning"
              aria-hidden="true"
            />
            Atencion requerida
          </Pill>
        </div>
        <p className="truncate text-body-sm text-muted-foreground">
          {stock.sinStock} productos sin stock • {stock.bajoMinimo} bajo el
          minimo
        </p>
      </KpiCard>

      <KpiCard
        titulo="Estado de caja"
        etiqueta={
          caja.abierta ? (
            <Pill tono="success">
              <span
                className="size-1.5 animate-pulse rounded-full bg-success"
                aria-hidden="true"
              />
              Caja abierta
            </Pill>
          ) : (
            <Pill tono="neutral">Caja cerrada</Pill>
          )
        }
        valor={formatearPesos(caja.saldo)}
        icono={Wallet}
        tono="neutral"
      >
        <div className="flex items-center justify-between gap-space-xs">
          <span className="truncate text-body-sm text-muted-foreground">
            {caja.turno} • {caja.responsable} ({caja.desde} hs)
          </span>
          <Link
            to="/caja"
            className="inline-flex items-center gap-0.5 whitespace-nowrap text-label-sm text-primary hover:text-primary-hover"
          >
            Ver arqueo
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </KpiCard>
    </section>
  );
}
