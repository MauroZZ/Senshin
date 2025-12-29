# Senshin - Plataforma Web de Destilados Artesanales

![Senshin Banner](/src/assets/images/placeholder_hero.png)

> **Nota**: Este proyecto es una web de difusión para una marca ficticia de alcohol. No incluye e-commerce funcional.

## 🍸 Descripción

**Senshin** (洗心 - "Espíritu Avanzado") es una plataforma web moderna y minimalista diseñada para una marca de destilados artesanales premium. El sitio busca transmitir elegancia, pureza y tradición a través de una experiencia visual inmersiva.

El objetivo principal es la difusión de la marca, mostrando su catálogo de productos, recetas de coctelería y el storytelling detrás de sus destilerías.

## ✨ Características Principales

-   **Diseño Premium**: Estética sobria con colores oscuros, tipografía elegante y acentos dorados.
-   **Verificación de Edad (Age Gate)**: Modal obligatorio de +18 años que persiste la sesión del usuario.
-   **Catálogo de Productos**: Visualización de Sakes, Gins y Whiskies con detalles de cata y maridaje.
-   **Mixología**: Sección de recetas de cócteles con instrucciones paso a paso.
-   **Storytelling**: Páginas de historias y destilerías para conectar emocionalmente con el usuario.
-   **Arquitectura Modular**: Componentes React reutilizables y capa de servicios desacoplada.
-   **Responsive**: Adaptado perfectamente a dispositivos móviles y escritorio.
-   **Panel de Administración**: Gestión de productos a través de una interfaz web protegida con autenticación PHP.

## 🛠️ Tecnologías

-   **Frontend**: React v18+ con Vite
-   **Backend**: PHP puro (sin frameworks)
-   **Routing**: React Router DOM v6
-   **Estilos**: CSS3 Puro (Variables CSS, Flexbox, Grid)
-   **Datos**: Archivos JSON estáticos simulando una API REST
-   **Autenticación**: Sesiones PHP para el panel admin
-   **Servidor de Desarrollo**: Vite para frontend, PHP built-in server para backend

## 📂 Estructura del Proyecto

```
/
├── admin/              # Panel de administración PHP
│   ├── auth.php        # Verificación de autenticación
│   ├── dashboard.php   # Dashboard de gestión de productos
│   ├── index.php       # Redirección al login
│   ├── login.php       # Página de login
│   └── logout.php      # Cierre de sesión
├── public/             # Recursos estáticos y datos
│   ├── assets/         # Imágenes y recursos
│   └── data/           # Archivos JSON (productos, etc.)
├── src/                # Código fuente del frontend React
│   ├── assets/         # Recursos del frontend
│   ├── components/     # Componentes React
│   │   ├── features/   # Componentes específicos
│   │   └── layout/     # Componentes estructurales
│   ├── data/           # Datos JSON del frontend
│   ├── pages/          # Páginas principales
│   ├── services/       # Servicios de datos
│   └── context/        # Contextos React
├── router.php          # Enrutador principal del backend
├── package.json        # Dependencias del frontend
├── vite.config.js      # Configuración de Vite
└── index.html          # Punto de entrada del frontend
```

## 🚀 Instalación y Ejecución Local

### Prerrequisitos
- Node.js (v16 o superior)
- PHP (v7.4 o superior) con soporte para sesiones

### Pasos de Instalación

1.  **Clonar el repositorio**:
    ```bash
    git clone <url-del-repo>
    cd senshin-proyecto
    ```

2.  **Instalar dependencias del frontend**:
    ```bash
    npm install
    ```

3.  **Ejecutar en desarrollo**:
    - Iniciar el servidor del frontend (Vite):
      ```bash
      npm run dev
      ```
      Accede en `http://localhost:5173`

    - En otra terminal, iniciar el servidor del backend (PHP):
      ```bash
      php -S localhost:8000 router.php
      ```
      El backend estará disponible en `http://localhost:8000`

### Explicación del Uso de Dos Servidores

Durante el desarrollo, se utilizan dos servidores independientes para evitar conflictos entre React y PHP:

- **Servidor Vite (Frontend)**: Maneja el desarrollo del frontend React, proporcionando hot-reload, bundling optimizado y proxy a la API del backend.
- **Servidor PHP (Backend)**: Sirve las rutas de la API (`/api/*`) y el panel de administración (`/admin/*`). En producción, este servidor también entrega el frontend compilado desde `/dist`.

El frontend se configura con rutas absolutas (ej. `/api/admin/login`) para que funcionen tanto en desarrollo como en producción sin conflictos.

### Construcción para Producción

1.  **Construir el frontend**:
    ```bash
    npm run build
    ```
    Los archivos compilados se generan en `/dist`.

2.  **Servir en producción**:
    Configura tu servidor web (Apache/Nginx) para que apunte a `router.php` como punto de entrada. Este archivo enrutará las solicitudes: API y admin al backend PHP, y el resto al frontend compilado.

## 🔐 Acceso y Funcionamiento del Panel Admin

El panel de administración permite gestionar los productos de la marca a través de una interfaz web segura.

### Acceso
- **URL**: `http://localhost:8000/admin` (en desarrollo) o `/admin` en producción.
- **Credenciales por defecto**:
  - Usuario: `admin`
  - Contraseña: `admin123`

### Funcionalidades
- **Login/Logout**: Autenticación basada en sesiones PHP.
- **Gestión de Productos**: Agregar, editar y eliminar productos desde el dashboard.
- **Datos Persistidos**: Los cambios se guardan en archivos JSON (`public/data/products.json`).
- **Interfaz Simple**: Formularios modales para operaciones CRUD con validación básica.

**Nota**: Las credenciales están hardcodeadas para fines de desarrollo. En producción, implementar un sistema de autenticación seguro.

## ⚠️ Aviso Legal

El contenido de este sitio está dirigido exclusivamente a mayores de 18 años.
**Beber con moderación.** Prohibida su venta a menores.

---

Desarrollado con ❤️ para Senshin.
