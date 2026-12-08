import { cn } from "cn";
import type { ComponentProps } from "react";

export type TonoPill = "success" | "warning" | "danger" | "primary" | "neutral";

const estilos: Record<TonoPill, string> = {
  success: "bg-success-soft text-success-soft-foreground",
  warning: "bg-warning-soft text-warning-soft-foreground",
  danger: "bg-destructive-soft text-destructive-soft-foreground",
  primary: "bg-primary/10 text-primary",
  neutral: "bg-surface-container text-foreground",
};

type Props = ComponentProps<"span"> & { tono: TonoPill };

export function Pill({ tono, className, ...props }: Props) {
  return (
    <span
      className={cn(
        "inline-block items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-label-sm font-semibold",
        estilos[tono],
        className,
      )}
      {...props}
    ></span>
  );
}
