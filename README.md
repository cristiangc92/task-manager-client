# Task Manager Client

Frontend de la aplicación de gestión de tareas, desarrollado con React + Vite.

## 🛠️ Stack

- React + Vite
- React Router DOM
- Axios
- CSS Modules
- Deploy: Vercel

## 🚀 URL de producción

```
https://task-manager-client-ashy.vercel.app
```

## 🔗 Backend

Repositorio: https://github.com/cristiangc92/task-manager-client  
API en producción: https://task-manager-api-production-2fbf.up.railway.app

## ⚙️ Correr en local

1. Clonar el repositorio
2. Instalar dependencias

```bash
npm install
```

3. Crear un archivo `.env` con la URL del backend:

```
VITE_API_URL=https://task-manager-api-production-2fbf.up.railway.app/api
```

4. Levantar el servidor

```bash
npm run dev
```

## 📱 Funcionalidades

- Registro e inicio de sesión con JWT
- Crear, editar y eliminar tareas
- Filtros por estado y prioridad
- Rutas protegidas por autenticación
- Diseño responsive