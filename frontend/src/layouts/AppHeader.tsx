import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { SucursalBadge } from "./SucursalBadge";
import { Button } from "@/components/ui/button";
import { UserMenu } from "./UserMenu";
import { ModeToggle } from "@/components/mode-toggle";

const NOTIFICACIONES_SIN_LEER = 3;

export function AppHeader() {
  const buscadorRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const alPresionarTecla = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        buscadorRef.current?.focus();
      }
    };

    window.addEventListener("keydown", alPresionarTecla);
    return () => window.removeEventListener("keydown", alPresionarTecla);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-space-md bg-card/90 px-gutter shadow-elevation-1 backdrop-blur-xl lg:px-gutter-desktop">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-6" />

      <div className="flex flex-1 items-center gap-space-md">
        <div role="Search" className="relative w-full max-w-xl">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            ref={buscadorRef}
            type="search"
            aria-label="Buscar producto, codigo de barras o venta"
            placeholder="Buscar producto, codigo de barras o venta..."
            className="h-10 bg-surface-container-low pl-10 pr-16"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded bg-surface-container-highest px-1.5 py-0.5 text-label-sm text-muted-foreground sm:inline-block">
            Ctrl k
          </kbd>
        </div>
        <SucursalBadge />
      </div>

      <div className="flex items-center gap-space-sm">
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={`Notificaciones, ${NOTIFICACIONES_SIN_LEER} sin leer`}
        >
          <Bell className="size-5" aria-hidden="true" />
          {NOTIFICACIONES_SIN_LEER > 0 && (
            <span
              aria-hidden="true"
              className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-label-sm text-destructive-foreground"
            >
              {NOTIFICACIONES_SIN_LEER > 9 ? "9+" : NOTIFICACIONES_SIN_LEER}
            </span>
          )}
        </Button>
        <Separator orientation="vertical" className="h-8" />
        <ModeToggle />
        <Separator orientation="vertical" className="h-8" />
        <UserMenu />
      </div>
    </header>
  );
}
