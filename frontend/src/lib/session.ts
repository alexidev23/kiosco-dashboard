import { useNavigate } from "react-router";

export type Rol = "Admin" | "Cajero" | "Deposito";

export interface Usuario {
  nombre: string;
  email: string;
  rol: Rol;
}

export interface Sucursal {
  nombre: string;
  kisoco: string;
  direccion: string;
  telefono: string;
  horario: string;
}

export const etiquetaRol: Record<Rol, string> = {
  Admin: "Admin",
  Cajero: "Cajero",
  Deposito: "Deposito",
};

export function useSession() {
  const navigate = useNavigate();

  const usuario: Usuario = {
    nombre: "Alexis",
    email: "admin@kiosco.com",
    rol: "Admin",
  };

  const sucursal: Sucursal = {
    nombre: "Sucursal Centro",
    kisoco: "Kiosco 1",
    direccion: "San Martin 1234",
    telefono: "(351) 555-5432",
    horario: "Todo los dias, de 7:00 a 23:00",
  };

  const cerrarSession = () => {
    navigate("/login");
  };

  return { usuario, sucursal, cerrarSession };
}
