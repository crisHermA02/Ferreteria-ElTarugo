# Ferretería El Tarugo (E-Commerce)
**Proyecto Semestral - DUOC UC (Fullstack II)**

## Descripción del Proyecto
**Ferretería El Tarugo** (anteriormente caso "Ferretería Los Maestros") es un negocio familiar con 22 años de trayectoria física. Este proyecto representa su transformación digital, llevando la tienda a la era moderna mediante el desarrollo de una plataforma web (E-commerce) robusta, rápida y responsiva, integrada en tiempo real con una API REST y base de datos PostgreSQL.

### Funcionalidades Principales
- **Gestión de Usuarios y Autenticación:** Sistema de registro, inicio de sesión con tokens JWT, perfiles y control de acceso por roles (Administrador, Cliente, Contratista).
- **Experiencia de Compra:** Catálogo interactivo con búsqueda y filtros por categoría, vista detallada de productos, sección de ofertas y carrito de compras dinámico.
- **Checkout y Gestión de Pedidos:** Proceso de compra conectado al backend transaccional con descuento automático de stock e historial de pedidos para usuarios y administradores.
- **Panel Administrativo:** Dashboard con métricas en tiempo real, gestión de solicitudes, administración de catálogo y stock, alertas de ítems críticos, categorías, usuarios y reportes.
- **Contacto:** Canales de comunicación directa e información de la tienda.

---

## Equipo de Desarrollo (Integrantes)
- **Axel Matías Cortés Mesías** - [ax.cortesm@duocuc.cl](mailto:ax.cortesm@duocuc.cl)
- **Cristóbal Ramón Hermosilla Andrades** - [cr.hermosillaa@duocuc.cl](mailto:cr.hermosillaa@duocuc.cl)
- **Carlos Felipe Neculman Villarroel** - [Ca.neculman@duocuc.cl](mailto:Ca.neculman@duocuc.cl)

---

## Stack Tecnológico
Este proyecto fue construido utilizando herramientas modernas de desarrollo web:

- **Core:** React.js + Vite
- **Enrutamiento:** React Router DOM
- **Estilos y UI:** React Bootstrap (Bootstrap 5)
- **Cliente HTTP y Autenticación:** Axios con interceptores JWT (`Bearer Token`)
- **Gestión de Estado:** React Context API (`AuthContext`, `ProductosContext`, `CarritoContext`)
- **Testing:** Vitest & React Testing Library

---

### Repositorio de Backend
- https://github.com/crisHermA02/backend-eltarugo

---

## Estructura de Carpetas
El front-end está estructurado siguiendo los principios de la metodología **Atomic Design** y separación por capas de servicio para garantizar un código modular, escalable y fácil de mantener:

```text
src/
 ┣ assets/            # Archivos estáticos
 ┃ ┗ img/             # Imágenes locales (logos, banners, fotografías de productos)
 ┣ components/        # Interfaz de usuario (UI)
 ┃ ┣ atoms/           # Componentes básicos (Botones, Badges, Precios)
 ┃ ┣ molecules/       # Agrupaciones de átomos (Ítem individual, tarjetas, encabezados)
 ┃ ┣ organism/        # Secciones complejas (Grilla de catálogo, tablas admin, modales, navbars)
 ┃ ┗ templates/       # Estructuras de página (PlantillaPublica, PlantillaAdmin)
 ┣ context/           # Estados globales de la aplicación (Auth, Carrito, Productos)
 ┣ data/              # Mapeo local de respaldo para rutas de imágenes de catálogo
 ┣ dto/               # Transformadores y normalizadores de datos (API <-> Frontend)
 ┣ hooks/             # Custom Hooks (useTituloPagina, useTableroAdmin, etc.)
 ┣ pages/             # Vistas principales públicas y administrativas renderizadas por el router
 ┣ services/          # Capa de comunicación con la API REST (api, productoService, pedidoService)
 ┣ utils/             # Funciones de utilidad (Filtros, formateadores, validaciones)
 ┣ App.jsx            # Componente raíz y configuración de Rutas protegidas
 ┗ main.jsx           # Punto de entrada de la aplicación
```

## Cobertura Test

<img width="1147" height="851" alt="Reporte de cobertura 1" src="https://github.com/user-attachments/assets/e585b2b6-ab95-4664-b99a-44313281c877" />
<img width="1040" height="863" alt="Reporte de cobertura 2" src="https://github.com/user-attachments/assets/ab2b9e33-8ddb-422d-bb79-435efbcab091" />
<img width="1153" height="339" alt="Reporte de cobertura 3" src="https://github.com/user-attachments/assets/fcbd30f3-9fc0-4738-9865-c5ab4987bfb5" />

## Cómo Ejecutar el Proyecto
Sigue estos pasos para configurar y correr la aplicación en tu entorno local.

### Requisitos Previos
Asegúrate de tener instalado **Node.js** (versión 18 o superior), **npm** y tener levantado el servidor backend.

### Pasos de Instalación y Ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/crisHermA02/Ferreteria-ElTarugo.git
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Configurar la URL del backend creando un archivo `.env` en la raíz del proyecto:
   ```env
   VITE_API_URL=http://<URL_BACKEND>:3000/api
   ```
4. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

### Comandos de Test y Compilación
- **Ejecutar pruebas unitarias:** `npm run test`
- **Generar reporte de cobertura de pruebas:** `npm run test:cov`
- **Compilar para producción:** `npm run build`

## Material Complementario
- https://drive.google.com/drive/folders/1O1AH67Dr2NBIZvCtvRHHtCrjQp7M-8Rw?usp=sharing


