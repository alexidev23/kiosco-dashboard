const pesos = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
});

const variacion = new Intl.NumberFormat("es-AR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
});

const fecha = new Intl.DateTimeFormat("es-AR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const nombreDelDia = new Intl.DateTimeFormat("es-AR", { weekday: "long" });

export const formatearPesos = (valor: number) => pesos.format(valor);
export const formatearVariacion = (valor: number) =>
  `${variacion.format(valor)}%`;
export const formatearFecha = (fechaADar: Date) => fecha.format(fechaADar);

function partesDeFecha(iso: string) {
  const [anio, mes, dia] = iso.split("-").map(Number);
  return { anio, mes, dia };
}

export function formatearDiaMes(iso: string) {
  const { mes, dia } = partesDeFecha(iso);
  return `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}`;
}

export function formatearDiaLargo(iso: string) {
  const { anio, mes, dia } = partesDeFecha(iso);
  const nombre = nombreDelDia.format(new Date(anio, mes - 1, dia));
  return `${nombre.charAt(0).toUpperCase()}${nombre.slice(1)} ${formatearDiaMes(iso)}`;
}

export function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}
