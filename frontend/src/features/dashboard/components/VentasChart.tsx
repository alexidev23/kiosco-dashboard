import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  XAxis,
} from "recharts";
import { Panel } from "@/components/Panel";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  obtenerVentas,
  type RangoVentas,
} from "@/features/dashboard/mock-data";
import {
  formatearDiaLargo,
  formatearDiaMes,
  formatearPesos,
} from "@/lib/format";
import { cn } from "@/lib/utils";

const chartConfig = {
  total: { label: "Ventas", color: "var(--chart-1)" },
} satisfies ChartConfig;

const rangos: { valor: RangoVentas; etiqueta: string; titulo: string }[] = [
  {
    valor: "2-semanas",
    etiqueta: "2 semanas",
    titulo: "Ventas últimas 2 semanas",
  },
  {
    valor: "mes-actual",
    etiqueta: "Mes actual",
    titulo: "Ventas del mes actual",
  },
  {
    valor: "mes-anterior",
    etiqueta: "Mes anterior",
    titulo: "Ventas del mes anterior",
  },
];

type Props = { className?: string };

export function VentasChart({ className }: Props) {
  const [rango, setRango] = useState<RangoVentas>("2-semanas");

  const serie = obtenerVentas(rango);
  const titulo = rangos.find((r) => r.valor === rango)?.titulo;

  return (
    <Panel className={cn("flex flex-col gap-space-md", className)}>
      <div className="flex flex-col justify-between gap-space-sm sm:flex-row sm:items-center">
        <div>
          <h2 className="text-headline-sm text-foreground">{titulo}</h2>
          <p className="text-body-sm text-muted-foreground">
            Tendencia diaria de facturación neta de mostrador
          </p>
        </div>

        <div
          role="group"
          aria-label="Rango de fechas"
          className="flex items-center gap-1 self-start rounded-lg bg-surface-container p-1 sm:self-auto"
        >
          {rangos.map(({ valor, etiqueta }) => (
            <button
              key={valor}
              type="button"
              aria-pressed={rango === valor}
              onClick={() => setRango(valor)}
              className={cn(
                "rounded-md px-space-sm py-1 text-label-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                rango === valor
                  ? "bg-card text-primary shadow-elevation-1"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {etiqueta}
            </button>
          ))}
        </div>
      </div>

      <ChartContainer config={chartConfig} className="h-64 w-full">
        <AreaChart
          accessibilityLayer
          data={serie.puntos}
          margin={{ top: 12, left: 8, right: 8 }}
        >
          <defs>
            <linearGradient id="relleno-ventas" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-total)"
                stopOpacity={0.32}
              />
              <stop
                offset="100%"
                stopColor="var(--color-total)"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={false} strokeDasharray="4 4" />
          <XAxis
            dataKey="fecha"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            minTickGap={24}
            tickFormatter={formatearDiaMes}
          />

          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                labelFormatter={(fecha) => formatearDiaLargo(String(fecha))}
                formatter={(valor) => (
                  <span className="font-semibold tabular-nums text-foreground">
                    {formatearPesos(Number(valor))}
                  </span>
                )}
              />
            }
          />

          <ReferenceLine
            y={serie.promedioDiario}
            stroke="var(--chart-2)"
            strokeDasharray="5 5"
            label={{
              value: "Promedio diario",
              position: "insideTopRight",
              fill: "var(--muted-foreground)",
              fontSize: 11,
            }}
          />

          <Area
            dataKey="total"
            type="monotone"
            stroke="var(--color-total)"
            strokeWidth={3}
            fill="url(#relleno-ventas)"
            dot={false}
            activeDot={{ r: 5 }}
          />

          <ReferenceDot
            x={serie.mejorDia.fecha}
            y={serie.mejorDia.total}
            r={5}
            fill="var(--color-total)"
            stroke="var(--card)"
            strokeWidth={2}
          />
        </AreaChart>
      </ChartContainer>

      <div className="flex flex-wrap items-center justify-between gap-x-space-md gap-y-1 rounded-lg bg-surface-container-low px-space-sm py-2 text-body-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Total facturado en el período:{" "}
          <strong className="text-foreground">
            {formatearPesos(serie.total)}
          </strong>
        </span>
        <span>
          Mejor día:{" "}
          <strong className="text-foreground">
            {formatearDiaLargo(serie.mejorDia.fecha)} (
            {formatearPesos(serie.mejorDia.total)})
          </strong>
        </span>
      </div>
    </Panel>
  );
}
