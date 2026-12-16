# Ferretería El Tarugo (E-Commerce)
**Proyecto Semestral - DUOC UC (Fullstack II)**

## Descripción del Proyecto
**Ferretería El Tarugo** (anteriormente caso "Ferretería Los Maestros") es un negocio familiar con 22 años de trayectoria física. Este proyecto representa su transformación digital, llevando la tienda a la era moderna mediante el desarrollo de una plataforma web (E-commerce) robusta, rápida y responsiva, integrada en tiempo real con una API REST y base de datos PostgreSQL.

### Funcionalidades Principales
- **Gestión de Usuarios y Autenticación:** Registro, inicio de sesión con tokens JWT, perfiles y control de acceso por roles (Administrador, Cliente, Contratista y Vendedor). La sesión se revalida contra el backend al cargar la aplicación.
- **Experiencia de Compra:** Catálogo interactivo con búsqueda y filtros por categoría, vista detallada de productos, sección de ofertas y carrito de compras dinámico (persistido en el navegador).
- **Checkout con Webpay:** El pedido se crea en el backend con estado *Pendiente* y el cliente paga en Webpay Plus. Al volver, la página de resultado muestra el comprobante (pago aprobado) o el motivo (rechazado, anulado o expirado). El stock se descuenta al crear el pedido y se devuelve si el pago no se completa.
- **Pedidos:** Historial de pedidos para el usuario y comprobante imprimible. Los contratistas reciben descuento automático y pueden pedir factura.
- **Panel Administrativo:** Dashboard con métricas, gestión de solicitudes, administración de catálogo y stock, alertas de ítems críticos, categorías, usuarios y reportes.
- **Contacto, Nosotros y Blog:** Formulario de contacto conectado a la API (con estados de carga y error), mapa de ubicación de la tienda e información del negocio.
- **Tolerancia a fallos:** Si el backend no responde, el catálogo muestra un mensaje de error en lugar de quedar en blanco.

---

## Equipo de Desarrollo (Integrantes)
- **Axel Matías Cortés Mesías** - [ax.cortesm@duocuc.cl](mailto:ax.cortesm@duocuc.cl)
- **Cristóbal Ramón Hermosilla Andrades** - [cr.hermosillaa@duocuc.cl](mailto:cr.hermosillaa@duocuc.cl)
- **Carlos Felipe Neculman Villarroel** - [Ca.neculman@duocuc.cl](mailto:Ca.neculman@duocuc.cl)

---

## Stack Tecnológico
Este proyecto fue construido utilizando herramientas modernas de desarrollo web:

- **Core:** React 19 + Vite 8
- **Enrutamiento:** React Router DOM 7
- **Estilos y UI:** React Bootstrap (Bootstrap 5) y tipografía Inter (`@fontsource-variable/inter`)
- **Cliente HTTP y Autenticación:** Axios con interceptor JWT (`Bearer Token`)
- **Gestión de Estado:** React Context API (`AuthContext`, `ProductosContext`, `CarritoContext`)
- **Pagos:** Webpay Plus (Transbank), integrado en el backend
- **Testing:** Vitest & React Testing Library
- **Calidad de código:** oxlint

---

### Repositorio de Backend
- https://github.com/crisHermA02/backend-eltarugo

El backend es una API REST (Node.js + Express + PostgreSQL) con documentación Swagger en `http://<URL_BACKEND>:3000/api-docs`. Las instrucciones de la base de datos, las migraciones y las variables de entorno del servidor están en el README de ese repositorio.

---

## Roles y Acceso a Rutas
Los roles se guardan en la tabla `roles` de la base de datos, compartida con otra aplicación. Por eso los identificadores 4, 5 y 6 pertenecen a esa otra aplicación y El Tarugo no los utiliza.

| id_rol | Rol | Uso en El Tarugo |
|:------:|-----|------------------|
| 1 | Administrador | Acceso total al panel, incluida la gestión de usuarios |
| 2 | Cliente | Compra, pedidos propios y perfil |
| 3 | Contratista | Igual que Cliente, con descuento y factura |
| 7 | Vendedor | Compra y panel de gestión, sin gestión de usuarios |

| Tipo de ruta | Rutas | Quién accede |
|--------------|-------|--------------|
| Pública | `/`, `/catalogo`, `/categoria/:nombre`, `/buscar/:texto`, `/producto/:id`, `/carrito`, `/ofertas`, `/nosotros`, `/blog`, `/contacto`, `/login`, `/registro` | Cualquier visitante |
| Con sesión | `/checkout`, `/resultado`, `/mis-pedidos`, `/perfil` | Usuario autenticado |
| Panel (personal) | `/admin`, `/admin/solicitudes`, `/admin/catalogo`, `/admin/items-criticos`, `/admin/categorias`, `/admin/reportes` | Administrador y Vendedor |
| Solo administrador | `/admin/usuarios`, `/admin/usuarios/:email/pedidos` | Administrador |
| No encontrada | `*` | Cualquier visitante |

`RutaProtegida` espera a que se revalide la sesión antes de decidir: sin sesión redirige a `/login`, y con un rol no permitido redirige al inicio. El registro desde la interfaz solo permite crear cuentas de Cliente y Contratista.

---

## Flujo de Pago (Webpay)
1. En `/checkout` el usuario confirma sus datos y el frontend llama a `POST /pedidos`.
2. El backend crea el pedido en estado *Pendiente*, descuenta el stock y devuelve `webpay: { url, token }`.
3. El frontend envía un formulario `POST` con `token_ws` hacia Webpay (`src/utils/webpay.js`).
4. Webpay devuelve al usuario al backend, que confirma o cierra el pago y redirige a `/resultado?id=<id_pedido>`.
5. `/resultado` consulta el pedido y muestra el comprobante, la confirmación pendiente o el motivo de falla. El carrito se vacía solo cuando el pago queda aprobado.

El backend usa el ambiente de integración de Transbank, por lo que solo funcionan las tarjetas de prueba publicadas en su documentación para desarrolladores.

---

## Estructura de Carpetas
El front-end está estructurado siguiendo los principios de la metodología **Atomic Design** y separación por capas de servicio para garantizar un código modular, escalable y fácil de mantener:

```text
src/
 ┣ assets/            # Archivos estáticos
 ┃ ┗ img/             # Imágenes locales (logos, banners, fotografías de productos)
 ┣ components/        # Interfaz de usuario (UI)
 ┃ ┣ atoms/           # Componentes básicos (Botones, Badges, Precios, Encabezado de página)
 ┃ ┣ molecules/       # Agrupaciones de átomos (Ítem individual, tarjetas, RutaProtegida, comprobantes)
 ┃ ┣ organism/        # Secciones complejas (Grilla de catálogo, tablas admin, modales, navbar, footer)
 ┃ ┗ templates/       # Estructuras de página (PlantillaPublica, PlantillaAdmin)
 ┣ context/           # Estados globales de la aplicación (Auth, Carrito, Productos)
 ┣ data/              # Mapeo local de respaldo para rutas de imágenes de catálogo
 ┣ dto/               # Transformadores y normalizadores de datos (API <-> Frontend)
 ┣ hooks/             # Custom Hooks (useCheckout, useTituloPagina, useTableroAdmin, etc.)
 ┣ pages/             # Vistas públicas y administrativas renderizadas por el router
 ┣ services/          # Capa de comunicación con la API REST (api, auth, producto, pedido, usuario, categoría)
 ┣ styles/            # Hoja de estilos del sistema de diseño
 ┣ utils/             # Funciones de utilidad (filtros, formateadores, validaciones, Webpay)
 ┣ App.jsx            # Componente raíz y configuración de rutas protegidas
 ┗ main.jsx           # Punto de entrada de la aplicación
```

## Cobertura Test
Las pruebas se ejecutan con **Vitest** y **React Testing Library** (`npm run test:cov`). La última ejecución pasó **13 suites y 50 pruebas, todas en verde**, en unos 9 segundos.

| Métrica | Cobertura global |
|---------|:----------------:|
| Sentencias | 28,48 % |
| Ramas | 37,86 % |
| Funciones | 22,7 % |
| Líneas | 28,38 % |

**Qué se prueba:**
- **Rutas y permisos:** `RutaProtegida` (sin sesión, rol no permitido y acceso permitido) con 100 % de cobertura.
- **Componentes:** `Boton`, `Precio`, ítem de carrito, tarjeta de producto, tarjeta de bienvenida y tabla de ítems críticos (100 % de líneas).
- **Páginas:** estados de la página de resultado de pago (aprobado, pendiente y no completado).
- **Servicios y utilidades:** `productoService`, validaciones, filtros, formato de precios y categorías.

La cobertura global es moderada porque la medición incluye todos los componentes de interfaz que no tienen pruebas propias, como formularios, tablas y modales del panel. Las pruebas se concentraron en la lógica de acceso, las reglas de negocio del frontend y los componentes que más se reutilizan.

<img width="506" height="805" alt="Reporte_vitest" src="https://github.com/user-attachments/assets/0ae05407-284b-4e08-b422-bcfcb4916032" />

## Cómo Ejecutar el Proyecto
Sigue estos pasos para configurar y correr la aplicación en tu entorno local.

### Requisitos Previos
- **Node.js 22.12 o superior** (Vite 8 y Vitest 5 no funcionan con versiones anteriores) y **npm**.
- El **servidor backend levantado** y con su base de datos migrada. Sin él, el catálogo mostrará un mensaje de error.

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
   VITE_API_URL=http://<URL_BACKEND>:3000/api/v1
   ```
4. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

### Comandos de Test y Compilación
- **Ejecutar pruebas en modo observador:** `npm run test`
- **Ejecutar pruebas una sola vez:** `npm run test:run`
- **Generar reporte de cobertura de pruebas:** `npm run test:cov`
- **Revisar el código con el linter:** `npm run lint`
- **Compilar para producción:** `npm run build`
- **Previsualizar la compilación:** `npm run preview`

## Material Complementario
- https://drive.google.com/drive/folders/1O1AH67Dr2NBIZvCtvRHHtCrjQp7M-8Rw?usp=sharing
