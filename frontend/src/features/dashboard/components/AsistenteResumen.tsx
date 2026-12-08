import {
  CircleCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  WandSparkles,
} from "lucide-react";
import { useNavigate } from "react-router";
import { Panel } from "@/components/Panel";
import { Pill } from "@/components/Pill";
import { Button } from "@/components/ui/button";
import {
  resumenIAMock,
  type SegmentoTexto,
} from "@/features/dashboard/mock-data";
import { formatearPesos } from "@/lib/format";
import { cn } from "@/lib/utils";

const estilosEnfasis: Record<NonNullable<SegmentoTexto["enfasis"]>, string> = {
  positivo: "font-bold text-success-soft-foreground",
  fuerte: "font-bold text-foreground",
};

type Props = { className?: string };

export function AsistenteResumen({ className }: Props) {
  const navigate = useNavigate();
  const { generadoA, diagnostico, oportunidad, ordenesListas } = resumenIAMock;

  return (
    <Panel
      className={cn(
        "relative flex min-w-0 flex-col justify-between gap-space-md overflow-hidden bg-linear-to-br from-surface-container-lowest via-surface-container-low to-surface-container-high/40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/10 blur-2xl"
      />

      <div className="relative flex flex-col gap-space-md">
        <div className="flex items-center justify-between gap-space-xs">
          <div className="flex items-center gap-space-xs">
            <div className="flex size-8 items-center justify-center rounded-lg bg-warning-soft text-warning-soft-foreground">
              <Sparkles className="size-5" aria-hidden="true" />
            </div>
            <h2 className="text-headline-sm text-foreground">Asistente IA</h2>
          </div>
          <Pill tono="neutral">Hoy {generadoA} hs</Pill>
        </div>

        <div className="flex flex-col gap-space-xs">
          <h3 className="text-label-lg font-bold text-primary">
            Diagnóstico y sugerencias IA
          </h3>
          <p className="text-body-md leading-relaxed text-foreground">
            {diagnostico.map((segmento, indice) =>
              segmento.enfasis ? (
                <strong
                  key={indice}
                  className={estilosEnfasis[segmento.enfasis]}
                >
                  {segmento.texto}
                </strong>
              ) : (
                <span key={indice}>{segmento.texto}</span>
              ),
            )}
          </p>
        </div>

        <div className="flex items-start gap-space-xs rounded-lg bg-card p-space-sm shadow-elevation-1">
          <Tag
            className="mt-0.5 size-4 shrink-0 text-warning-soft-foreground"
            aria-hidden="true"
          />
          <div>
            <p className="text-label-md text-warning-soft-foreground">
              {oportunidad.titulo}
            </p>
            <p className="text-body-sm text-muted-foreground">
              {oportunidad.detalle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-space-sm gap-y-1 rounded-lg bg-success-soft px-space-sm py-2 text-success-soft-foreground">
          <span className="flex items-center gap-1.5 text-label-md">
            <CircleCheck className="size-4" aria-hidden="true" />
            {ordenesListas.cantidad} órdenes optimizadas listas
          </span>
          <span className="text-label-md">
            Total: {formatearPesos(ordenesListas.total)}
          </span>
        </div>
      </div>

      <div className="relative flex flex-col gap-space-xs">
        <Button
          type="button"
          className="h-11 w-full gap-space-xs hover:bg-primary-hover"
          onClick={() => navigate("/asistente-ia")}
        >
          <WandSparkles aria-hidden="true" />
          Redactar pedido automático
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full gap-space-xs text-muted-foreground"
          disabled
        >
          <SlidersHorizontal aria-hidden="true" />
          Ajustar parámetros de sugerencia
        </Button>
      </div>
    </Panel>
  );
}
