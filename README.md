# Senshin - Artisanal Spirits Website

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

## 🛠️ Tecnologías

-   **Core**: React v18+
-   **Build Tool**: Vite
-   **Routing**: React Router DOM v6
-   **Estilos**: CSS3 Puro (Variables CSS, Flexbox, Grid)
-   **Datos**: JSON estático simulando una API REST.

## 🚀 Instalación y Uso

1.  **Clonar el repositorio** (o descargar los archivos):
    ```bash
    git clone <url-del-repo>
    cd senshin-proyecto
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Correr en desarrollo**:
    ```bash
    npm run dev
    ```
    Visita `http://localhost:5173` en tu navegador.

4.  **Construir para producción**:
    ```bash
    npm run build
    ```

## 📂 Estructura del Proyecto

```
src/
├── assets/          # Imágenes y recursos estáticos
├── components/
│   ├── features/    # Componentes específicos (Hero, ProductCard, CocktailItem, etc.)
│   └── layout/      # Componentes estructurales (Navbar, Footer, AgeGate)
├── data/            # Archivos JSON (Mock DB)
├── pages/           # Vistas principales (Home, Products, Stories, etc.)
├── services/        # Capa de lógica de datos (dataService.js)
├── App.jsx          # Configuración de rutas
├── App.css          # Estilos generales del contenedor
└── index.css        # Variables globales y reset
```

## ⚠️ Aviso Legal

El contenido de este sitio está dirigido exclusivamente a mayores de 18 años.
**Beber con moderación.** Prohibida su venta a menores.

---

Desarrollado con ❤️ para Senshin.
