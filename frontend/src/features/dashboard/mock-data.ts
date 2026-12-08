export type ResumenDia = {
  ventasHoy: {
    total: number;
    variacionVsAyer: number;
    tickets: number;
    ticketPromedio: number;
  };
  gananciaHoy: {
    total: number;
    margenBruto: number;
    variacionVsSemanaPasada: number;
    nota: string;
  };
  stock: {
    productosEnAlerta: number;
    sinStock: number;
    bajoMinimo: number;
  };
  caja: {
    abierta: boolean;
    saldo: number;
    turno: string;
    responsable: string;
    desde: string;
  };
};

// DATOS DE PRUEBA. Cuando exista el endpoint del dashboard (Etapa 6),
// esto se reemplaza por una consulta con TanStack Query.
export const resumenMock: ResumenDia = {
  ventasHoy: {
    total: 384520,
    variacionVsAyer: 14.2,
    tickets: 142,
    ticketPromedio: 2707.89,
  },
  gananciaHoy: {
    total: 115350,
    margenBruto: 30,
    variacionVsSemanaPasada: 8.5,
    nota: "Rendimiento optimizado en bebidas frías",
  },
  stock: {
    productosEnAlerta: 14,
    sinStock: 5,
    bajoMinimo: 9,
  },
  caja: {
    abierta: true,
    saldo: 68400,
    turno: "Turno Tarde",
    responsable: "Martín P.",
    desde: "14:00",
  },
};

/* ---------- Ventas por día ---------- */

export type RangoVentas = "2-semanas" | "mes-actual" | "mes-anterior";

export type PuntoVenta = {
  fecha: string; // "2026-12-04"
  total: number;
};

export type SerieVentas = {
  puntos: PuntoVenta[];
  total: number;
  promedioDiario: number;
  mejorDia: PuntoVenta;
};

const FACTOR_SEMANA = [0.9, 0.85, 0.88, 0.92, 0.98, 1.1, 1.3]; // domingo a sábado

function aIso(fecha: Date) {
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

function sumarDias(fecha: Date, dias: number) {
  return new Date(
    fecha.getFullYear(),
    fecha.getMonth(),
    fecha.getDate() + dias,
  );
}

function ventasDelDia(fecha: Date) {
  if (fecha.toDateString() === new Date().toDateString()) {
    return resumenMock.ventasHoy.total;
  }
  const diaAbsoluto = Math.floor(fecha.getTime() / 86_400_000);
  const variacion = 1 + 0.1 * Math.sin(diaAbsoluto * 1.7);
  return (
    Math.round((330_000 * FACTOR_SEMANA[fecha.getDay()] * variacion) / 100) *
    100
  );
}

function limitesDelRango(rango: RangoVentas) {
  const ahora = new Date();
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());

  if (rango === "2-semanas") {
    return { desde: sumarDias(hoy, -13), hasta: hoy };
  }
  if (rango === "mes-actual") {
    return {
      desde: new Date(hoy.getFullYear(), hoy.getMonth(), 1),
      hasta: hoy,
    };
  }
  return {
    desde: new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1),
    hasta: new Date(hoy.getFullYear(), hoy.getMonth(), 0),
  };
}

// DATOS DE PRUEBA: simula lo que devolvería GET /api/reportes/ventas?rango=...
export function obtenerVentas(rango: RangoVentas): SerieVentas {
  const { desde, hasta } = limitesDelRango(rango);

  const puntos: PuntoVenta[] = [];
  for (let dia = desde; dia <= hasta; dia = sumarDias(dia, 1)) {
    puntos.push({ fecha: aIso(dia), total: ventasDelDia(dia) });
  }

  const total = puntos.reduce((suma, punto) => suma + punto.total, 0);
  const mejorDia = puntos.reduce((mejor, punto) =>
    punto.total > mejor.total ? punto : mejor,
  );

  return {
    puntos,
    total,
    promedioDiario: Math.round(total / puntos.length),
    mejorDia,
  };
}

/* ---------- Productos más vendidos ---------- */

export type ProductoTop = {
  id: number;
  nombre: string;
  unidades: number;
  total: number;
};

export const topProductosMock: {
  items: ProductoTop[];
  totalArticulos: number;
} = {
  totalArticulos: 120,
  items: [
    { id: 1, nombre: "Coca-Cola 500ml Original", unidades: 186, total: 334800 },
    {
      id: 2,
      nombre: "Alfajor Jorgito Chocolate",
      unidades: 154,
      total: 138600,
    },
    { id: 3, nombre: "Papas Lays Clásicas 140g", unidades: 98, total: 215600 },
    {
      id: 4,
      nombre: "Cigarrillos Marlboro Box 20",
      unidades: 92,
      total: 276000,
    },
    {
      id: 5,
      nombre: "Agua Mineral Villavicencio 500ml",
      unidades: 76,
      total: 83600,
    },
  ],
};

/* ---------- Productos con stock bajo ---------- */

export type EstadoStock = "bajo" | "critico" | "agotado";

export type ProductoStockBajo = {
  id: number;
  nombre: string;
  ean: string;
  categoria: string;
  stockActual: number;
  sugerido: number;
  proveedor: string;
  ultimoCosto: number;
  estado: EstadoStock;
};

// DATOS DE PRUEBA: simula GET /api/productos/stock-bajo
export const stockBajoMock: {
  actualizadoHaceMin: number;
  items: ProductoStockBajo[];
} = {
  actualizadoHaceMin: 4,
  items: [
    {
      id: 1,
      nombre: "Alfajor Jorgito Blanco",
      ean: "7790580150150",
      categoria: "Golosinas / Alfajores",
      stockActual: 2,
      sugerido: 24,
      proveedor: "Distribuidora San Telmo",
      ultimoCosto: 650,
      estado: "critico",
    },
    {
      id: 2,
      nombre: "Cigarrillos Philip Morris Box",
      ean: "7791234567890",
      categoria: "Tabaco / Cigarrillos",
      stockActual: 4,
      sugerido: 30,
      proveedor: "Massalin Particulares",
      ultimoCosto: 2600,
      estado: "bajo",
    },
    {
      id: 3,
      nombre: "Papas Lays Clásicas 140g",
      ean: "7790123000543",
      categoria: "Snacks / Copetín",
      stockActual: 5,
      sugerido: 20,
      proveedor: "PepsiCo Snacks",
      ultimoCosto: 1650,
      estado: "bajo",
    },
    {
      id: 4,
      nombre: "Chicles Beldent Menta",
      ean: "7622101002030",
      categoria: "Golosinas / Chicles",
      stockActual: 0,
      sugerido: 40,
      proveedor: "Mondelez Arg",
      ultimoCosto: 480,
      estado: "agotado",
    },
    {
      id: 5,
      nombre: "Coca-Cola Zero 500ml",
      ean: "7790895000445",
      categoria: "Bebidas / Gaseosas",
      stockActual: 6,
      sugerido: 36,
      proveedor: "Femsa Distribución",
      ultimoCosto: 1350,
      estado: "bajo",
    },
    {
      id: 6,
      nombre: "Agua Mineral Villavicencio 500ml",
      ean: "7791813420125",
      categoria: "Bebidas / Aguas",
      stockActual: 0,
      sugerido: 48,
      proveedor: "Femsa Distribución",
      ultimoCosto: 700,
      estado: "agotado",
    },
    {
      id: 7,
      nombre: "Galletitas Oreo 118g",
      ean: "7622300123456",
      categoria: "Galletitas / Rellenas",
      stockActual: 4,
      sugerido: 24,
      proveedor: "Mondelez Arg",
      ultimoCosto: 1100,
      estado: "bajo",
    },
    {
      id: 8,
      nombre: "Cigarrillos Marlboro Box 20",
      ean: "7791234500111",
      categoria: "Tabaco / Cigarrillos",
      stockActual: 0,
      sugerido: 30,
      proveedor: "Massalin Particulares",
      ultimoCosto: 2750,
      estado: "agotado",
    },
    {
      id: 9,
      nombre: "Papas Pringles Original",
      ean: "7790310987654",
      categoria: "Snacks / Copetín",
      stockActual: 0,
      sugerido: 12,
      proveedor: "PepsiCo Snacks",
      ultimoCosto: 3200,
      estado: "agotado",
    },
    {
      id: 10,
      nombre: "Alfajor Cachafaz Chocolate",
      ean: "7790270012345",
      categoria: "Golosinas / Alfajores",
      stockActual: 5,
      sugerido: 24,
      proveedor: "Distribuidora San Telmo",
      ultimoCosto: 780,
      estado: "bajo",
    },
    {
      id: 11,
      nombre: "Gaseosa Sprite 1,5L",
      ean: "7790895009876",
      categoria: "Bebidas / Gaseosas",
      stockActual: 3,
      sugerido: 24,
      proveedor: "Femsa Distribución",
      ultimoCosto: 2100,
      estado: "critico",
    },
    {
      id: 12,
      nombre: "Chocolate Milka 100g",
      ean: "7622210456789",
      categoria: "Golosinas / Chocolates",
      stockActual: 6,
      sugerido: 20,
      proveedor: "Mondelez Arg",
      ultimoCosto: 1900,
      estado: "bajo",
    },
    {
      id: 13,
      nombre: "Yerba Mate Playadito 500g",
      ean: "7790001001115",
      categoria: "Almacén / Yerbas",
      stockActual: 4,
      sugerido: 20,
      proveedor: "Distribuidora San Telmo",
      ultimoCosto: 2400,
      estado: "bajo",
    },
    {
      id: 14,
      nombre: "Encendedor Bic Clásico",
      ean: "3086123456789",
      categoria: "Varios / Tabaquería",
      stockActual: 0,
      sugerido: 50,
      proveedor: "Massalin Particulares",
      ultimoCosto: 900,
      estado: "agotado",
    },
  ],
};

/* ---------- Resumen del asistente IA ---------- */

export type SegmentoTexto = {
  texto: string;
  enfasis?: "positivo" | "fuerte";
};

export type ResumenIA = {
  generadoA: string;
  diagnostico: SegmentoTexto[];
  oportunidad: { titulo: string; detalle: string };
  ordenesListas: { cantidad: number; total: number };
};

// DATOS DE PRUEBA: simula GET /api/asistente/resumen-diario (Etapa 8)
export const resumenIAMock: ResumenIA = {
  generadoA: "16:30",
  diagnostico: [
    { texto: "Hoy el ritmo de ventas de bebidas frías aumentó un " },
    { texto: "28%", enfasis: "positivo" },
    { texto: " debido a los " },
    { texto: "31°C de temperatura", enfasis: "fuerte" },
    {
      texto:
        ". Tenés 2 proveedores clave con día de pedido hoy (Femsa y San Telmo). Te sugiero reponer urgente alfajores Jorgito y gaseosas de 500ml antes de las 18:00 hs para evitar quiebre de stock en el turno noche.",
    },
  ],
  oportunidad: {
    titulo: "Oportunidad de compra",
    detalle:
      "Femsa ofrece 10% de descuento por bulto cerrado de Coca-Cola hasta mañana.",
  },
  ordenesListas: { cantidad: 3, total: 84120.5 },
};
