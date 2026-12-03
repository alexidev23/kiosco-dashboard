import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useSession } from "@/lib/session";
import { ChevronDown, Clock, MapPin, Phone } from "lucide-react";

export function SucursalBadge() {
  const { sucursal } = useSession();

  return (
    <Popover>
      <PopoverTrigger className="hidden items-center gap-space-xs rounded-full bg-surface-container px-space-sm py-1.5 text-label-sm whitespace-nowrap text-foreground transition-colors hover:bg-surface-container-high lg:flex">
        <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
        {sucursal.nombre} • {sucursal.kisoco}
        <ChevronDown
          className="size-3.5 text-muted-foreground"
          aria-hidden="true"
        />
      </PopoverTrigger>

      <PopoverContent align="start" className="w-72">
        <div className="flex flex-col gap-space-sm">
          <div>
            <p className="text-label-lg text-foreground">{sucursal.nombre}</p>
            <p className="text-body-sm text-muted-foreground">
              {sucursal.kisoco}
            </p>
          </div>
          <ul className="flex flex-col gap-space-sm text-body-md text-foreground">
            <li className="flex items-start gap-space-sm">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span>{sucursal.direccion}</span>
            </li>
            <li className="flex items-start gap-space-sm">
              <Phone
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span>{sucursal.telefono}</span>
            </li>
            <li className="flex items-start gap-space-sm">
              <Clock className="mt-0.5 shrink-0 text-muted-foreground" />
              <span>{sucursal.horario}</span>
            </li>
          </ul>
        </div>
      </PopoverContent>
    </Popover>
  );
}
