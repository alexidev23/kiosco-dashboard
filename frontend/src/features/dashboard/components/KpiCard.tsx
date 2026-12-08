import { Panel } from "@/components/Panel";
import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Tono = "primary" | "success" | "warning" | "neutral";

const estilosIcono: Record<Tono, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success-soft text-success-soft-foreground",
  warning: "bg-warning-soft text-warning-soft-foreground",
  neutral: "bg-surface-container-high text-primary",
};

interface Props {
  titulo: string;
  etiqueta?: ReactNode;
  valor: string;
  icono: LucideIcon;
  tono: Tono;
  children: ReactNode;
}

export function KpiCard({
  titulo,
  etiqueta,
  valor,
  icono: Icono,
  tono,
  children,
}: Props) {
  return (
    <Panel className="flex flex-col justify-between gap-space-md transition-shadow hover:shadow-elevation-2">
      <div className="flex items-start justify-between gap-space-sm">
        <div className="flex min-w-0 flex-col gap-space-xs">
          <div className="flex flex-wrap items-center gap-space-xs">
            <h2 className="uppercase text-label-md tracking-wide text-muted-foreground">
              {titulo}
            </h2>
            {etiqueta}
          </div>
          <p className="text-numeric-metric text-foreground text-2xl">
            {valor}
          </p>
        </div>

        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl",
            estilosIcono[tono],
          )}
        >
          <Icono className="size-6" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-col gap-space-xs">{children}</div>
    </Panel>
  );
}
