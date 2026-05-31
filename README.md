# Informe del proyecto: NOVA POS

## 1. Descripcion general
**NOVA POS** es una aplicacion movil tipo *Point of Sale* (punto de venta) para restaurantes,
desarrollada como **PWA (Progressive Web App)** con **Ionic + React + TypeScript** y **Firebase**.
Cubre el ciclo completo de servicio: el **mesero** toma el pedido, la **cocina** lo prepara en
tiempo real y la **caja** cobra y registra la venta. Funciona en celular, tablet, terminal de caja
y pantalla grande de cocina, e incluye **modo offline** con sincronizacion automatica a la nube.

- **URL en produccion:** https://nova-pos-63359.web.app

---

## 2. Objetivos
- Digitalizar la toma de pedidos y reducir errores de comunicacion entre servicio y cocina.
- Visualizar en tiempo real el estado de mesas y pedidos.
- Centralizar el cobro y el registro de ventas con un resumen diario.
- Garantizar continuidad operativa aun **sin conexion a internet**.

---

## 3. Tecnologias utilizadas

| Categoria | Tecnologia |
|-----------|------------|
| Framework UI | Ionic React 8 |
| Libreria base | React 18 + TypeScript 5 |
| Bundler / dev server | Vite 5 |
| Navegacion | React Router 5 (`@ionic/react-router`) |
| Autenticacion | Firebase Authentication (email/contrasena) |
| Base de datos | Cloud Firestore (tiempo real + persistencia offline) |
| Offline / instalacion | vite-plugin-pwa + Workbox (Service Worker) |
| Hosting | Firebase Hosting |
| Iconos | Ionicons |

---

## 4. Arquitectura general

```mermaid
flowchart TD
    subgraph Cliente["App NOVA POS (PWA)"]
        UI["Paginas / Componentes (Ionic React)"]
        CTX["AuthContext (sesion + rol)"]
        HOOKS["Hooks tiempo real\nuseTables / useOrders / useSales"]
        SRV["Services (capa de acceso a datos)"]
        SW["Service Worker (Workbox)"]
        IDB[("IndexedDB\nCache local de Firestore")]
    end

    subgraph Firebase["Firebase (Backend BaaS)"]
        AUTH["Authentication"]
        FS[("Cloud Firestore")]
    end

    UI --> CTX
    UI --> HOOKS
    HOOKS --> SRV
    CTX --> SRV
    SRV --> AUTH
    SRV --> FS
    SRV <--> IDB
    IDB <-. "sincroniza al reconectar" .-> FS
    SW -. "cachea app shell" .-> UI
```

---

## 5. Estructura de carpetas

```
src/
├── pages/        Pantallas por modulo (auth, waiter, cashier, kitchen) + Home
├── components/   Componentes reutilizables de interfaz
├── context/      AuthContext (sesion y rol del usuario)
├── hooks/        Hooks de datos en tiempo real + estado de conexion
├── routes/       Definicion de rutas y proteccion por rol
├── services/     Acceso a Firebase (auth, mesas, productos, pedidos, ventas)
├── helpers/      Utilidades, constantes, datos de ejemplo, soporte offline
├── shared/       Tipos / modelos de datos
└── theme/        Variables de color y estilos globales
```

---

## 6. Roles de usuario

| Rol | Acceso |
|-----|--------|
| `mesero` | Modulo Mesero |
| `caja` | Modulo Caja |
| `cocina` | Modulo Cocina |
| `administrador` | Todos los modulos + carga de datos de ejemplo |

El rol se asigna en el registro, se guarda en Firestore y las rutas se protegen con `ProtectedRoute`.

---

## 7. Modulos y funciones

### 7.1 Modulo Mesero
- Login y registro de usuarios.
- Ver y seleccionar mesas del restaurante (`WaiterTablesPage`).
- Agregar productos al pedido por categoria y modificar cantidades (`OrderPage`).
- Enviar comanda a cocina.
- Ver el estado del pedido en tiempo real: pendiente, en preparacion, listo, entregado.

### 7.2 Modulo Caja
- Ver todas las mesas con su estado y un conteo de libres / ocupadas / por cobrar (`CashierTablesPage`).
- Ver el detalle del pedido por mesa (`TableDetailPage`).
- Cobrar la cuenta eligiendo metodo de pago (efectivo, tarjeta, transferencia).
- Cerrar la mesa automaticamente al cobrar y registrar la venta.
- Resumen de ventas del dia con total, numero de ventas, productos y desglose por metodo de pago (`SalesSummaryPage`).

### 7.3 Modulo Cocina
- Pantalla tipo KDS (Kitchen Display System) en modo oscuro, optimizada para pantalla grande (`KitchenPage`).
- Pedidos en tiempo real mostrando mesa, hora y productos.
- Cambio de estado: pendiente -> en preparacion -> listo.
- Alerta de demora cuando un pedido supera cierto tiempo.

### 7.4 Hub / Administrador
- Pantalla de inicio (`HomePage`) que muestra los modulos segun el rol.
- El administrador puede cargar datos de ejemplo (12 mesas y un menu completo) con un clic.

### 7.5 Login 
> Se aclara que en el login tiene la opcion de crear usuario para que puedan ver el proyecto, en produccion real no estaria porque la creacion de usuarios controlada por admin.

---

## 8. Flujo de un pedido (de la mesa a la venta)

```mermaid
sequenceDiagram
    participant M as Mesero
    participant C as Cocina
    participant Cj as Caja
    participant FS as Firestore

    M->>FS: Crea pedido y envia comanda (estado: pendiente)
    FS-->>C: Pedido visible en tiempo real
    C->>FS: Cambia a "en preparacion"
    C->>FS: Cambia a "listo"
    FS-->>M: Mesero ve estado actualizado
    M->>Cj: Mesa marcada "por cobrar"
    Cj->>FS: Cobra, registra venta y cierra mesa (libre)
    FS-->>Cj: Resumen de ventas del dia actualizado
```

---

## 9. Modelo de datos (Firestore)

| Coleccion | Descripcion | Campos principales |
|-----------|-------------|--------------------|
| `users` | Usuarios y su rol | `uid`, `nombre`, `email`, `role` |
| `tables` | Mesas | `numero`, `nombre`, `capacidad`, `estado`, `pedidoActivoId` |
| `products` | Menu | `nombre`, `precio`, `categoria`, `disponible` |
| `orders` | Pedidos / comandas | `mesaNumero`, `meseroNombre`, `items[]`, `estado`, `total`, `enviadoCocina`, `pagado` |
| `sales` | Ventas registradas | `orderId`, `mesaNumero`, `cajeroNombre`, `metodoPago`, `total`, `items[]`, `creadoEn` |

**Estados manejados:**
- Mesa: `libre`, `ocupada`, `por_cobrar`.
- Pedido: `pendiente`, `en_preparacion`, `listo`, `entregado`.

---

## 10. Servicios y hooks (capa de datos)

| Servicio | Funcion |
|----------|---------|
| `authService` | Registro, login, logout, carga de perfil |
| `tableService` | Suscripcion a mesas y cambio de estado |
| `productService` | Catalogo de productos |
| `orderService` | Crear/actualizar pedidos, enviar a cocina, cambiar estado, marcar pagado |
| `salesService` | Registrar ventas y suscribirse al historial |
| `seedService` | Cargar datos de ejemplo |

| Hook | Funcion |
|------|---------|
| `useTables`, `useProducts`, `useOrders`, `useSales` | Datos en tiempo real (`onSnapshot`) |
| `useOnlineStatus` | Detecta conexion online/offline |

---

## 11. Funcionalidad offline y PWA
- **Service Worker (Workbox):** cachea el *app shell*; la app carga sin internet y es instalable como app nativa.
- **Base de datos local (IndexedDB):** persistencia offline multi-pestana de Firestore. Sin conexion,
  las lecturas se sirven de cache y las escrituras se encolan y se sincronizan solas al reconectar.
- **Escrituras optimistas** (`helpers/offline.ts`): la interfaz no se bloquea offline.
- **Banner de conexion** (`ConnectionStatus`): avisa cuando se pierde o recupera la conexion.

---

## 12. Diseno
- Estilo moderno, limpio y profesional con la paleta negro/naranja/blanco/gris (`theme/variables.css`).
- Responsive mediante grillas adaptativas para celular, tablet, caja y pantalla de cocina.
- Componentes con tarjetas, chips de estado de color y modo oscuro en cocina.

---

## 13. Despliegue
- **Firebase Hosting** con reescritura SPA (`firebase.json`).
- Comandos:
  - `npm run dev` — desarrollo.
  - `npm run build` — compilacion de produccion (genera el Service Worker).
  - `npm run preview` — previsualizacion del build (prueba offline real).
  - `npm run deploy` — build + despliegue a Firebase en un solo comando.

---

## 14. Estado actual
- Los tres modulos + administrador funcionando.
- Autenticacion con roles y rutas protegidas.
- Tiempo real con Firestore.
- Modo offline + PWA instalable.
- Build y lint sin errores.
- Desplegado en https://nova-pos-63359.web.app

---

## 15. APIs / backend consumidos
NOVA POS usa **Firebase como backend (BaaS)**; no requiere servidor propio:

| Servicio | Uso | SDK |
|----------|-----|-----|
| Firebase Authentication | Login, registro y sesion | `firebase/auth` |
| Cloud Firestore | Mesas, productos, pedidos y ventas en tiempo real | `firebase/firestore` |
| Firebase Hosting | Publicacion de la PWA | CLI `firebase` |

---

## **AUTHOR**
<table style="border-collapse: collapse; border: none;">
  <tr>
    <td align="center" width="150" style="border: none;">
      <a href="https://github.com/KevinMG1601">
        <img src="https://avatars.githubusercontent.com/u/143461336?v=4" width="100px" alt="Kevin Munoz"/><br />
        <span style="color: black; font-weight: bold;">Kevin Munoz</span>
      </a>
    </td>
    <td style="border: none; vertical-align: top;">
      Created by <b>Kevin Munoz</b>. I would like to know your opinion about this project. You can write me by <a href="mailto:kevin.andres2636@gmail.com">email</a> or connect with me on <a href="https://www.linkedin.com/in/kevin-mu%C3%B1oz-231b80303/">LinkedIn</a>.
    </td>
  </tr>
</table>
