import { useState, type FormEvent, type ReactNode } from "react";
import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import type { ProductoStockBajo } from "@/features/dashboard/mock-data";
import { formatearPesos } from "@/lib/format";

export type PedidoNuevo = {
  productoId: number;
  cantidad: number;
  observaciones: string;
};

const CANTIDAD_MAXIMA = 9999;

function Campo({
  id,
  etiqueta,
  children,
}: {
  id: string;
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label-md text-foreground">
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

type FormularioProps = {
  producto: ProductoStockBajo;
  onCancelar: () => void;
  onConfirmar: (pedido: PedidoNuevo) => void;
};

function FormularioOrden({
  producto,
  onCancelar,
  onConfirmar,
}: FormularioProps) {
  const [cantidad, setCantidad] = useState(String(producto.sugerido));
  const [observaciones, setObservaciones] = useState("");

  const cantidadNumero = Number(cantidad);
  const cantidadValida =
    Number.isInteger(cantidadNumero) &&
    cantidadNumero >= 1 &&
    cantidadNumero <= CANTIDAD_MAXIMA;
  const error = cantidadValida
    ? null
    : `Ingresá un número entero entre 1 y ${CANTIDAD_MAXIMA}.`;
  const total = cantidadValida ? cantidadNumero * producto.ultimoCosto : null;

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (!cantidadValida) return;
    onConfirmar({
      productoId: producto.id,
      cantidad: cantidadNumero,
      observaciones: observaciones.trim(),
    });
  };

  return (
    <form onSubmit={enviar} className="flex min-h-0 flex-1 flex-col">
      <SheetHeader>
        <div className="flex items-center gap-space-xs">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Truck className="size-5" aria-hidden="true" />
          </div>
          <SheetTitle className="text-headline-sm text-foreground">
            Generar orden de compra
          </SheetTitle>
        </div>
        <SheetDescription>
          Revisá el pedido antes de enviarlo al proveedor.
        </SheetDescription>
      </SheetHeader>

      <div className="flex flex-1 flex-col gap-space-md overflow-y-auto px-space-md py-space-sm">
        <Campo id="orden-producto" etiqueta="Producto">
          <Input
            id="orden-producto"
            readOnly
            value={producto.nombre}
            className="bg-surface-container-low"
          />
        </Campo>

        <Campo id="orden-proveedor" etiqueta="Proveedor asignado">
          <Input
            id="orden-proveedor"
            readOnly
            value={producto.proveedor}
            className="bg-surface-container-low"
          />
        </Campo>

        <div className="grid grid-cols-2 gap-space-sm">
          <Campo id="orden-cantidad" etiqueta="Cantidad (unidades)">
            <Input
              id="orden-cantidad"
              type="number"
              inputMode="numeric"
              min={1}
              max={CANTIDAD_MAXIMA}
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              aria-invalid={!cantidadValida}
              aria-describedby={error ? "orden-cantidad-error" : undefined}
            />
          </Campo>

          <Campo id="orden-costo" etiqueta="Costo unitario">
            <Input
              id="orden-costo"
              readOnly
              value={formatearPesos(producto.ultimoCosto)}
              className="bg-surface-container-low"
            />
          </Campo>
        </div>

        {error && (
          <p
            id="orden-cantidad-error"
            className="-mt-space-xs text-body-sm text-destructive"
          >
            {error}
          </p>
        )}

        <div className="flex items-center justify-between gap-space-sm rounded-lg bg-surface-container-low p-space-sm">
          <span className="text-label-md text-muted-foreground">
            Total estimado del pedido
          </span>
          <output
            htmlFor="orden-cantidad"
            className="text-headline-sm tabular-nums text-primary"
          >
            {total === null ? "—" : formatearPesos(total)}
          </output>
        </div>
        <p className="text-body-sm text-muted-foreground">
          Es una estimación: el total definitivo lo calcula el servidor con la
          lista de precios vigente.
        </p>

        <Campo
          id="orden-observaciones"
          etiqueta="Observaciones u horario de entrega"
        >
          <Textarea
            id="orden-observaciones"
            rows={3}
            maxLength={200}
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
            placeholder="Ej: Entregar antes de las 11:00 hs por la puerta lateral..."
          />
        </Campo>
      </div>

      <SheetFooter className="flex-row justify-end gap-space-sm">
        <Button type="button" variant="outline" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button
          type="submit"
          className="hover:bg-primary-hover"
          disabled={!cantidadValida}
        >
          Confirmar y enviar
        </Button>
      </SheetFooter>
    </form>
  );
}

type Props = {
  producto: ProductoStockBajo | null;
  abierto: boolean;
  onCerrar: () => void;
  onConfirmar: (pedido: PedidoNuevo) => void;
};

export function OrdenCompraSheet({
  producto,
  abierto,
  onCerrar,
  onConfirmar,
}: Props) {
  return (
    <Sheet
      open={abierto}
      onOpenChange={(estaAbierto) => {
        if (!estaAbierto) onCerrar();
      }}
    >
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        {producto && (
          <FormularioOrden
            key={producto.id}
            producto={producto}
            onCancelar={onCerrar}
            onConfirmar={onConfirmar}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}
