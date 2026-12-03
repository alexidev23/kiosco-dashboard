import { Link } from "react-router";

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-space-md bg-background">
      <h1 className="text-headline-lg text-foreground">Iniciar Sesion</h1>
      <Link to="/" className="text-label-lg text-primary underline">
        Ingresar (provisorio)
      </Link>
    </div>
  );
}
