import type { ReactNode } from "react";

interface Props {
  categoria: string;
  seccion: string;
  titulo: string;
  descripcion: string;
  acciones?: ReactNode;
}

export function PageHeader({
  categoria,
  seccion,
  titulo,
  descripcion,
  acciones,
}: Props) {
  return (
    <div className="flex flex-col justify-between gap-space-md lg:flex-row lg:items-center">
      <div className="flex flex-col gap-space-xs">
        <p className="flex items-center gap-space-xs text-label-md">
          <span className="uppercase tracking-wider text-muted-foreground">
            {categoria}
          </span>
          <span aria-hidden="true" className="text-muted-foreground">
            •
          </span>
          <span className="text-primary">{seccion}</span>
        </p>
        <h1 className="text-headline-lg tracking-tight text-foreground">
          {titulo}
        </h1>
        <p className="text-body-md text-muted-foreground">{descripcion}</p>
      </div>

      {acciones && (
        <div className="flex flex-wrap items-center gap-space-md">
          {acciones}
        </div>
      )}
    </div>
  );
}
