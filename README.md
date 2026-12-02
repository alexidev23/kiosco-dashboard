# Sistema de gestión para kiosco

Dashboard web para gestionar un kiosco: productos, depósito, proveedores, ventas, finanzas, empleados y seguridad, con un asistente de IA para notificaciones y mensajes.

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | React + TypeScript + Tailwind CSS, TanStack Query, React Hook Form + Zod |
| Backend | ASP.NET Core Web API (.NET 10 LTS, compatible con .NET 8+), Entity Framework Core |
| Base de datos | PostgreSQL (o SQL Server) |
| Auth | JWT + refresh token, roles |
| Infra | Docker Compose, GitHub Actions |
| Docs de API | Swagger / OpenAPI (cliente TypeScript generado con NSwag u openapi-typescript) |

## Cómo usar esta guía

Cada etapa termina con un **criterio de "hecho"**. No pases a la siguiente hasta cumplirlo. El orden está pensado para que cada etapa se apoye en la anterior y siempre tengas algo funcionando que mostrar.

---

## Etapa 0: Preparación del proyecto

**Objetivo:** tener el entorno listo para trabajar.

- [ ] Repositorio en GitHub con carpetas `/backend` y `/frontend`
- [ ] `docker-compose.yml` con PostgreSQL
- [ ] Proyecto .NET creado (Clean Architecture: `Api`, `Application`, `Domain`, `Infrastructure`)
- [ ] Proyecto React + TypeScript + Tailwind creado con Vite
- [ ] Convenciones: ESLint, Prettier, `.editorconfig`, commits ordenados
- [ ] README con instrucciones para levantar todo

**Hecho cuando:** `docker compose up` levanta la base y ambos proyectos corren en local.

## Etapa 1: Base del backend

**Objetivo:** infraestructura común que usarán todos los módulos.

- [ ] EF Core conectado a PostgreSQL, con migraciones
- [ ] Swagger configurado
- [ ] Manejo global de errores (respuestas con formato uniforme)
- [ ] Logging (Serilog)
- [ ] Validaciones con FluentValidation
- [ ] CORS configurado para el frontend

**Hecho cuando:** un endpoint de prueba responde y queda registrado en logs.

## Etapa 2: Autenticación, roles y empleados

**Objetivo:** que solo entren usuarios autorizados.

- [ ] Entidad `Usuario` / `Empleado` con contraseña hasheada
- [ ] Login con JWT y refresh token
- [ ] Roles: `Admin`, `Cajero`, `Deposito`
- [ ] Endpoints protegidos por rol
- [ ] Frontend: pantalla de login, rutas protegidas, layout del dashboard con menú según rol
- [ ] CRUD de empleados (solo Admin)

**Hecho cuando:** un cajero no puede entrar a pantallas de admin, ni desde la UI ni llamando a la API directamente.

## Etapa 3: Productos, categorías y depósito

**Objetivo:** el catálogo y el control de stock.

- [ ] CRUD de productos (nombre, código de barras, categoría, precio de costo y de venta, stock mínimo)
- [ ] CRUD de categorías
- [ ] Stock por producto con **movimientos de stock** (ingreso, egreso, ajuste, merma), nunca editar el número directo
- [ ] Alerta de stock bajo (producto por debajo del mínimo)
- [ ] Frontend: tabla con búsqueda, filtros y paginación; formularios con validación
- [ ] Importar productos desde CSV (opcional)

**Hecho cuando:** podés cargar productos, ajustar stock y ver la lista de productos con stock bajo.

## Etapa 4: Proveedores y compras

**Objetivo:** controlar de dónde viene la mercadería.

- [ ] CRUD de proveedores (contacto, WhatsApp, email, productos que provee)
- [ ] Pedidos de compra con estados (borrador, enviado, recibido, cancelado)
- [ ] Recepción de mercadería: al marcar "recibido" se generan movimientos de stock de ingreso
- [ ] Historial de precios de costo por proveedor
- [ ] Frontend: pantalla de proveedores y de pedidos

**Hecho cuando:** creás un pedido, lo recibís y el stock sube solo.

## Etapa 5: Ventas (punto de venta)

**Objetivo:** el corazón del sistema.

- [ ] Pantalla de venta rápida: buscar por nombre o código de barras, carrito, cantidades
- [ ] Medios de pago: efectivo, transferencia, tarjeta, Mercado Pago (opcional)
- [ ] Cada venta se guarda en **una transacción de base de datos**: crear venta + detalle + descontar stock, todo o nada
- [ ] Control de stock insuficiente y de concurrencia (dos cajeros vendiendo el mismo producto)
- [ ] Anulación de venta (revierte el stock)
- [ ] Comprobante / ticket imprimible
- [ ] Historial de ventas con filtros por fecha, cajero y medio de pago

**Hecho cuando:** una venta descuenta stock correctamente, y una anulación lo devuelve.

## Etapa 6: Caja y finanzas

**Objetivo:** saber cuánto entra y cuánto sale.

- [ ] Apertura y cierre de caja por turno, con arqueo (esperado vs. real)
- [ ] Registro de gastos (alquiler, servicios, sueldos, etc.)
- [ ] Reportes: ventas por día/semana/mes, ganancia (venta - costo), productos más vendidos, ventas por empleado
- [ ] Dashboard con gráficos (Recharts) y tarjetas de resumen
- [ ] Exportar reportes a CSV o PDF

**Hecho cuando:** el dashboard muestra ventas y ganancia reales del período elegido.

## Etapa 7: Auditoría y turnos de empleados

**Objetivo:** trazabilidad y organización del personal.

- [ ] Registro de auditoría: quién creó, modificó o anuló qué y cuándo
- [ ] Horarios y turnos de empleados (calendario semanal)
- [ ] Vincular cada caja y venta con el empleado en turno
- [ ] Pantalla de auditoría (solo Admin)

**Hecho cuando:** cualquier cambio sensible (precio, anulación, ajuste de stock) queda registrado con su autor.

## Etapa 8: Inteligencia artificial

**Objetivo:** un asistente que ahorre trabajo, siempre con confirmación humana.

- [ ] Servicio en el backend que llama a la API de un modelo (la API key vive solo en el servidor, nunca en el frontend)
- [ ] **Mensaje a proveedores:** el sistema detecta productos con stock bajo, la IA redacta el pedido y el usuario lo revisa antes de enviarlo (copiar, WhatsApp o email)
- [ ] **Notificaciones inteligentes:** resumen diario ("5 productos con stock bajo, ventas de ayer, caja sin cerrar")
- [ ] **Chat del negocio:** responde preguntas como "¿cuánto vendí esta semana?" usando function calling sobre tus propios endpoints (solo lectura al principio)
- [ ] Límites de uso y manejo de errores si la API falla

**Hecho cuando:** con un clic generás un mensaje correcto para cada proveedor con sus productos faltantes.

## Etapa 9: Seguridad e integraciones

**Objetivo:** control físico y digital del local.

- [ ] Registro de accesos y movimientos de caja sospechosos (anulaciones, descuentos, aperturas fuera de horario)
- [ ] Alertas al administrador por esos eventos
- [ ] Integración con cámaras o alarma vía webhooks o API del fabricante (opcional, depende del hardware)
- [ ] Endurecimiento: rate limiting, HTTPS, headers de seguridad, backup automático de la base

**Hecho cuando:** un evento sospechoso genera una alerta visible y queda guardado.

## Etapa 10: Calidad, despliegue y cierre

**Objetivo:** dejar el proyecto listo para mostrar.

- [ ] Tests unitarios del dominio (ventas, stock) y de integración de los endpoints críticos
- [ ] Tests del frontend en flujos clave (login, venta)
- [ ] CI con GitHub Actions: build + tests en cada push
- [ ] Deploy: backend y base (Azure, Railway o Render) y frontend (Vercel o Netlify)
- [ ] Datos de ejemplo (seed) para que quien lo pruebe vea el sistema con contenido
- [ ] README final con capturas, arquitectura y demo en vivo
- [ ] Versión de escritorio con Tauri o Electron (opcional, útil para impresora de tickets o lector de código de barras)

**Hecho cuando:** alguien puede abrir el link, entrar con un usuario de prueba y recorrer todo el sistema.

---

## Resumen de avance

| Etapa | Módulo | Estado |
|---|---|---|
| 0 | Preparación | ⬜ |
| 1 | Base del backend | ⬜ |
| 2 | Auth, roles, empleados | ⬜ |
| 3 | Productos y depósito | ⬜ |
| 4 | Proveedores y compras | ⬜ |
| 5 | Ventas (POS) | ⬜ |
| 6 | Caja y finanzas | ⬜ |
| 7 | Auditoría y turnos | ⬜ |
| 8 | IA | ⬜ |
| 9 | Seguridad | ⬜ |
| 10 | Calidad y deploy | ⬜ |

**MVP usable:** etapas 0 a 5 (ya podés vender y controlar stock). Las etapas 6 a 10 lo convierten en el 100%.
