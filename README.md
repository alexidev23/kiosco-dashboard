# Kiosco

Sistema de gestión para kiosco: productos, ventas, caja y más.

## Requisitos

- .NET SDK (versión LTS vigente)
- Docker Desktop
- Git

## Levantar el entorno

1. Copiar `.env.example` a `.env` y completar los valores.
2. Iniciar la base de datos: `docker compose up -d`
3. Compilar: `cd backend && dotnet build`
4. Ejecutar la API: `dotnet run --project src/Kiosco.Api`
5. Correr los tests: `dotnet test`

## Estructura

- `backend/`: API en ASP.NET Core con arquitectura en capas
- `frontend/`: aplicación React
