# 📚 App de Gestión de Libros
Una aplicación web para probar el API rest [LibrosAPI](https://github.com/JairSilva09/LibrosAPI). Ha sido desarrollada con React, TypeScript y Vite.
---

## 🚀 Características
- 📖 Ver libros - Explora todos los libros disponibles
- 🔐 Autenticación - Sistema de registro y login seguro
-  ➕ Agregar libros - Añade nuevos libros a tu colección
- ✏️ Editar libros - Modifica información existente
- 🗑️ Eliminar libros - Remueve libros de tu biblioteca
---

## 🛠️ Tecnologías Utilizadas
- Frontend: React 18 + TypeScript
- Build Tool: Vite
- Routing: React Router v6
- HTTP Client: Axios
- Backend: API REST con Node.js, Express y MongoDB
- Autenticación: JWT (JSON Web Tokens)

## 🛠 Requisitos

- Node.js (v14 o superior)
- npm o yarn
---

## ⚙ Instalación

1. **Clona el repositorio:**

```bash
    git clone https://github.com/JairSilva09/libros-app
    cd libros-app
```

2. **instalar dependencias:**
```bash    
    npm install
```
3. **Configurar la API (Editar el archivo src/services/api.ts)**
```text    
    // Cambia esta URL según donde esté tu API
    const API_BASE_URL = 'http://localhost:3000/api';
```
4. **inicializar o levantar el servidor:**
```bash
    npm run dev
```
5. **Abrir en el navegador:**
```text
    http://localhost:5173
```
## 🎯 Funcionalidades Principales
Para Todos los Usuarios

- ✅ Ver lista de libros
- ✅ Ver detalles de libros
- ✅ Registrarse como nuevo usuario
- ✅ Iniciar sesión

Solo para Usuarios Autenticados 

- ✅ Agregar nuevos libros
- ✅ Editar libros existentes
- ✅ Eliminar libros
- ✅ Cambiar estado de libros (disponible/reservado)

## Author
- [@JairSilva09](https://www.github.com/JairSilva09)

## Version
1.0.0


