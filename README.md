# Noticias Full (Web)

Proyecto unificado: frontend (React) + backend (Express + MongoDB).

## Ejecutar (opciones)

1. Instalar dependencias raíz (opcional, `concurrently` será instalado aquí):
   ```bash
   npm install
   ```
2. Ejecutar ambos servicios (desde la raíz):
   ```bash
   npm run dev
   ```
   (Este script usa `concurrently` para instalar y arrancar backend y frontend. Si prefieres correr cada uno por separado, sigue los pasos siguientes)

### Backend (manual)
```bash
cd backend
npm install
# copia .env.example a .env y añade tu MONGO_URI si quieres usar una DB real
npm run start
```
Backend corre en http://localhost:4000

### Frontend (manual)
```bash
cd frontend
npm install
npm start
```
Frontend corre en http://localhost:3000 y consume la API en http://localhost:4000/api

## Notas
- El backend intenta conectarse a MongoDB si `MONGO_URI` está en `.env`. Si la conexión falla o no está, usará datos en memoria con una noticia de ejemplo ya presente.
- La UI es sencilla y usa **CSS puro**.
