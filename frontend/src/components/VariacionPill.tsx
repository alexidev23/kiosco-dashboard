import { ArrowDown, ArrowUp } from "lucide-react";
import { Pill } from "./Pill";
import { formatearVariacion } from "@/lib/format";

export function VariacionPill({ valor }: { valor: number }) {
  const tono = valor > 0 ? "success" : valor < 0 ? "danger" : "neutral";

  return (
    <Pill tono={tono} className="flex py-0.5">
      {valor > 0 && <ArrowUp className="size-3" aria-hidden="true" />}
      {valor < 0 && <ArrowDown className="size-1" aria-hidden="true" />}
      <span className="text-xs">{formatearVariacion(valor)}</span>
    </Pill>
  );
}
