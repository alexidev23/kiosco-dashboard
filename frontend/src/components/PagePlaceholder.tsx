interface Props {
  titulo: string;
  descripcion: string;
}

export function PagePlaceholder({ titulo, descripcion }: Props) {
  return (
    <div className="flex flex-col gap-space-xs">
      <h1 className="text-headline-lg text-foreground">{titulo}</h1>
      <p className="text-body-md text-muted-foreground">{descripcion}</p>
    </div>
  );
}
