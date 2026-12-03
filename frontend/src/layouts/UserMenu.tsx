import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { etiquetaRol, useSession } from "@/lib/session";
import { ChevronDown, LogOut } from "lucide-react";

function iniciales(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

export function UserMenu() {
  const { usuario, cerrarSession } = useSession();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Menu de usuario: ${usuario.nombre}`}
        className="flex items-center gap-space-sm rounded-lg px-space-sm py-1 text-left outline-none transition-colors hover:bg-surface-container-low focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar className="size-8">
          <AvatarFallback className="bg-primary/10 text-label-md text-primary">
            {iniciales(usuario.nombre)}
          </AvatarFallback>
        </Avatar>

        <span className="hidden flex-col sm:flex">
          <span className="text-label-md leading-tight text-foreground">
            {usuario.nombre}
          </span>
          <Badge className="mt-0.5 h-auto w-fit rounded bg-primary/10 px-1.5 py-0 text-label-sm text-primary">
            {etiquetaRol[usuario.rol]}
          </Badge>
        </span>

        <ChevronDown
          className="size-4 text-muted-foreground"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block text-label-md text-foreground">
              {usuario.nombre}
            </span>
            <span className="block text-body-sm font-normal text-muted-foreground">
              {usuario.email}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={cerrarSession}>
          <LogOut aria-hidden="true" />
          Cerrar Session
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
