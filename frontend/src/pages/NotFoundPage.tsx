import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-space-md bg-background">
      <h1 className="text-headline-lg text-foreground">Pagina no encontrada</h1>
      <p className="text-body-md text-muted-foreground">
        La direccion que buscas no existe
      </p>
      <Link to="/" className="text-label-lg text-primary underline">
        Volver al inicio
      </Link>
    </div>
  );
}
