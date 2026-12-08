import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  pagina: number;
  totalPaginas: number;
  onCambiar: (pagina: number) => void;
};

export function Paginacion({ pagina, totalPaginas, onCambiar }: Props) {
  if (totalPaginas <= 1) return null;

  const paginas = Array.from(
    { length: totalPaginas },
    (_, indice) => indice + 1,
  );

  return (
    <nav aria-label="Paginación" className="flex items-center gap-1">
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="size-8"
        aria-label="Página anterior"
        disabled={pagina === 1}
        onClick={() => onCambiar(pagina - 1)}
      >
        <ChevronLeft aria-hidden="true" />
      </Button>

      {paginas.map((numero) => (
        <Button
          key={numero}
          type="button"
          variant={numero === pagina ? "default" : "ghost"}
          className="size-8 p-0"
          aria-label={`Página ${numero}`}
          aria-current={numero === pagina ? "page" : undefined}
          onClick={() => onCambiar(numero)}
        >
          {numero}
        </Button>
      ))}

      <Button
        type="button"
        variant="outline"
        size="icon"
        className="size-8"
        aria-label="Página siguiente"
        disabled={pagina === totalPaginas}
        onClick={() => onCambiar(pagina + 1)}
      >
        <ChevronRight aria-hidden="true" />
      </Button>
    </nav>
  );
}
