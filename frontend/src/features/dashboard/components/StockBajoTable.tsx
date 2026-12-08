import { useState } from "react";
import { ChevronDown, Clock, Search, ShoppingCart } from "lucide-react";
import { Paginacion } from "@/components/Paginacion";
import { Panel } from "@/components/Panel";
import { Pill, type TonoPill } from "@/components/Pill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  stockBajoMock,
  type EstadoStock,
  type ProductoStockBajo,
} from "@/features/dashboard/mock-data";
import { formatearPesos, normalizar } from "@/lib/format";
import { cn } from "@/lib/utils";

const POR_PAGINA = 5;
const TODOS = "todos";

const estadoStock: Record<
  EstadoStock,
  { etiqueta: string; tono: TonoPill; className?: string }
> = {
  bajo: { etiqueta: "Bajo", tono: "warning" },
  critico: { etiqueta: "Crítico", tono: "danger" },
  agotado: {
    etiqueta: "Agotado",
    tono: "danger",
    className: "bg-destructive text-destructive-foreground",
  },
};

type Props = {
  onPedir?: (producto: ProductoStockBajo) => void;
  className?: string;
};

export function StockBajoTable({ onPedir, className }: Props) {
  const { items, actualizadoHaceMin } = stockBajoMock;

  const [busqueda, setBusqueda] = useState("");
  const [proveedor, setProveedor] = useState(TODOS);
  const [pagina, setPagina] = useState(1);

  const proveedores = [
    ...new Set(items.map((producto) => producto.proveedor)),
  ].sort((a, b) => a.localeCompare(b, "es"));

  const texto = normalizar(busqueda.trim());
  const filtrados = items.filter((producto) => {
    const coincideTexto =
      texto === "" ||
      normalizar(
        `${producto.nombre} ${producto.ean} ${producto.categoria}`,
      ).includes(texto);
    const coincideProveedor =
      proveedor === TODOS || producto.proveedor === proveedor;
    return coincideTexto && coincideProveedor;
  });

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = filtrados.slice(inicio, inicio + POR_PAGINA);

  const cambiarBusqueda = (valor: string) => {
    setBusqueda(valor);
    setPagina(1);
  };

  const cambiarProveedor = (valor: string) => {
    setProveedor(valor);
    setPagina(1);
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setProveedor(TODOS);
    setPagina(1);
  };

  return (
    <Panel className={cn("flex min-w-0 flex-col gap-space-md", className)}>
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <h2 className="text-headline-sm text-foreground">
            Productos con stock bajo
          </h2>
          <Pill tono="danger">{items.length} alertas</Pill>
        </div>
        <p className="flex items-center gap-1 text-body-sm text-muted-foreground">
          <Clock className="size-4" aria-hidden="true" />
          Actualizado hace {actualizadoHaceMin} min
        </p>
      </div>

      <div className="flex flex-col gap-space-sm sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={busqueda}
            onChange={(e) => cambiarBusqueda(e.target.value)}
            aria-label="Filtrar por producto, código EAN o categoría"
            placeholder="Filtrar producto, código EAN o categoría..."
            className="h-10 bg-surface-container-low pl-10"
          />
        </div>

        <div className="relative sm:w-64">
          <select
            value={proveedor}
            onChange={(e) => cambiarProveedor(e.target.value)}
            aria-label="Filtrar por proveedor"
            className="h-10 w-full appearance-none rounded-lg border border-input bg-card pl-3 pr-9 text-body-md text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value={TODOS}>Todos los proveedores</option>
            {proveedores.map((nombre) => (
              <option key={nombre} value={nombre}>
                {nombre}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </div>

      <Table>
        <TableCaption className="sr-only">
          Productos con stock bajo, crítico o agotado, con la cantidad sugerida
          a pedir
        </TableCaption>
        <TableHeader>
          <TableRow className="bg-surface-container-low hover:bg-surface-container-low">
            <TableHead className="text-label-sm uppercase tracking-wide text-muted-foreground">
              Producto y categoría
            </TableHead>
            <TableHead className="text-center text-label-sm uppercase tracking-wide text-muted-foreground">
              Stock actual
            </TableHead>
            <TableHead className="text-label-sm uppercase tracking-wide text-muted-foreground">
              Sugerido
            </TableHead>
            <TableHead className="text-label-sm uppercase tracking-wide text-muted-foreground">
              Proveedor
            </TableHead>
            <TableHead className="text-right text-label-sm uppercase tracking-wide text-muted-foreground">
              Último costo
            </TableHead>
            <TableHead className="text-right text-label-sm uppercase tracking-wide text-muted-foreground">
              Acción
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {visibles.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-32 text-center whitespace-normal"
              >
                <p className="text-body-md text-muted-foreground">
                  No hay productos que coincidan con tu búsqueda.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-space-sm"
                  onClick={limpiarFiltros}
                >
                  Limpiar filtros
                </Button>
              </TableCell>
            </TableRow>
          ) : (
            visibles.map((producto) => {
              const estado = estadoStock[producto.estado];
              const agotado = producto.estado === "agotado";

              return (
                <TableRow
                  key={producto.id}
                  className={cn(agotado && "bg-destructive-soft/40")}
                >
                  <TableCell className="min-w-56 whitespace-normal">
                    <p className="text-label-lg text-foreground">
                      {producto.nombre}
                    </p>
                    <p className="text-body-sm text-muted-foreground">
                      <span className="tabular-nums">{producto.ean}</span> •{" "}
                      {producto.categoria}
                    </p>
                  </TableCell>

                  <TableCell className="text-center">
                    <Pill tono={estado.tono} className={estado.className}>
                      {producto.stockActual} u. ({estado.etiqueta})
                    </Pill>
                  </TableCell>

                  <TableCell className="text-body-md text-foreground">
                    {producto.sugerido} u.
                  </TableCell>

                  <TableCell className="text-body-md text-foreground">
                    {producto.proveedor}
                  </TableCell>

                  <TableCell className="text-right text-label-lg text-foreground">
                    {formatearPesos(producto.ultimoCosto)}
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      type="button"
                      size="sm"
                      className={cn(
                        "gap-1.5",
                        agotado
                          ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          : "hover:bg-primary-hover",
                      )}
                      onClick={() => onPedir?.(producto)}
                    >
                      <ShoppingCart aria-hidden="true" />
                      {agotado ? "Pedir urgente" : "Pedir"}
                      <span className="sr-only"> {producto.nombre}</span>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      <div className="flex flex-col items-center justify-between gap-space-sm sm:flex-row">
        <p aria-live="polite" className="text-body-sm text-muted-foreground">
          {filtrados.length === 0 ? (
            "Sin resultados"
          ) : (
            <>
              Mostrando{" "}
              <strong className="text-foreground">
                {inicio + 1}-{inicio + visibles.length}
              </strong>{" "}
              de <strong className="text-foreground">{filtrados.length}</strong>{" "}
              productos
            </>
          )}
        </p>
        <Paginacion
          pagina={pagina}
          totalPaginas={totalPaginas}
          onCambiar={setPagina}
        />
      </div>
    </Panel>
  );
}
