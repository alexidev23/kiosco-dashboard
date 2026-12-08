import { cn } from "cn";
import type { ComponentProps } from "react";

export function Panel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-xl bg-card p-space-md shadow-elevation-1",
        className,
      )}
      {...props}
    />
  );
}
