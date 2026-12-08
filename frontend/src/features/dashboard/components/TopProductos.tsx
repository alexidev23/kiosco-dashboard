import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Panel } from "@/components/Panel";
import { Pill } from "@/components/Pill";
import { topProductosMock } from "@/features/dashboard/mock-data";
import { formatearPesos } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = { className?: string };

export function TopProductos({ className }: Props) {
  const { items, totalArticulos } = topProductosMock;
  const maximo = Math.max(...items.map((producto) => producto.unidades));

  return (
    <Panel
      className={cn("flex flex-col justify-between gap-space-md", className)}
    >
      <div className="flex flex-col gap-space-md">
        <div className="flex items-start justify-between gap-space-sm">
          <div>
            <h2 className="text-headline-sm text-foreground">
              Productos más vendidos
            </h2>
            <p className="text-body-sm text-muted-foreground">
              Top 5 por unidades vendidas hoy
            </p>
          </div>
          <Pill tono="primary">Ranking</Pill>
        </div>

        <ol className="flex flex-col gap-space-sm">
          {items.map((producto, indice) => (
            <li key={producto.id} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-space-sm text-label-md">
                <span className="truncate text-foreground">
                  {indice + 1}. {producto.nombre}
                </span>
                <span className="whitespace-nowrap text-muted-foreground">
                  {producto.unidades} u. <span aria-hidden="true">|</span>{" "}
                  <strong className="text-foreground">
                    {formatearPesos(producto.total)}
                  </strong>
                </span>
              </div>

              <div
                aria-hidden="true"
                className="h-3 w-full overflow-hidden rounded-full bg-surface-container"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-500"
                  style={{ width: `${(producto.unidades / maximo) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="text-right">
        <Link
          to="/reportes"
          className="inline-flex items-center gap-1 text-label-md text-primary hover:text-primary-hover"
        >
          Ver ranking completo de {totalArticulos} artículos
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </Panel>
  );
}
