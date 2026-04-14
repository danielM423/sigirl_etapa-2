# 📋 DIAGNÓSTICO COMPLETO - SIGIRL System

## 🏗️ PARTE 1: ESTRUCTURA ACTUAL (QUÉ EXISTE)

### BACKEND (Django)

#### Models (`inventario/models.py`) - ✅ FUNCIONANDO
```
├── Categoria
│   ├── nombre (CharField)
│
├── Producto
│   ├── nombre, tipo, categoria (FK)
│   ├── cantidad, minimo
│   ├── ubicacion, fecha_vencimiento
│   └── Métodos: bajo_stock(), por_vencer()
│
├── Movimiento
│   ├── tipo (entrada/salida)
│   └── [Incompleto - necesita revisión]
│
└── Pedido
    ├── producto (FK), usuario (FK)
    ├── cantidad, estado (PENDIENTE/APROBADO/RECHAZADO)
    └── [Necesita revisión]
```

#### Serializers (`inventario/serializers.py`) - ✅ FUNCIONANDO
```
├── CategoriaSerializer → Categoria completa
├── ProductoSerializer → Producto + bajo_stock, por_vencer (read-only)
├── MovimientoSerializer → Movimiento completo
└── PedidoSerializer → Pedido + producto_nombre, stock_actual
```

#### Views (`inventario/views.py`) - ✅ FUNCIONANDO
```
├── PublicTokenObtainPairView (PUBLIC) → Login
├── PublicTokenRefreshView (PUBLIC) → Refresh token
├── ProductoViewSet → CRUD completo (AUTH requerido)
├── CategoriaViewSet → CRUD completo (AUTH requerido)
├── MovimientoViewSet → CRUD completo (AUTH requerido)
├── PedidoViewSet → CRUD + update con lógica stock (AUTH requerido)
├── register() (PUBLIC) → Crea usuarios
└── get_current_user() (AUTH) → Obtiene datos usuario actual
```

#### URLs (`sigirl/urls.py`) - ✅ FUNCIONANDO
```
POST   /api/token/              → Obtener JWT
POST   /api/token/refresh/      → Refrescar token
POST   /api/register/           → Registrar usuario
GET    /api/auth/user/          → Datos usuario actual
GET/POST /api/productos/        → Producto CRUD
GET/POST /api/categorias/       → Categoría CRUD
GET/POST /api/movimientos/      → Movimiento CRUD
GET/POST /api/pedidos/          → Pedido CRUD
```

#### Settings (`sigirl/settings.py`) - ✅ FUNCIONANDO
```
✅ JWT Authentication activado
✅ CORS habilitado (permite frontend)
✅ REST Framework configurado
✅ BASE_DIR correcto
✅ ALLOWED_HOSTS = ['*']
✅ DEBUG = True (cambiar en producción)
```

---

### FRONTEND (React)

#### Servicios (`src/services/`) - ✅ FUNCIONANDO
```
api.js
├── baseURL = "http://127.0.0.1:8000/api/"
├── Interceptor Request: Agrega token al header
├── Interceptor Response: Maneja 401 → redirige a /login
└── Logging: Muestra token en console
```

#### Context (`src/context/UserContext.jsx`) - ✅ FUNCIONANDO
```
UserContext
├── user: { username, is_staff }
├── isAdmin: boolean
├── setUser, setIsAdmin
└── Se inicializa desde localStorage al cargar
```

#### Componentes (`src/components/`) - ✅ FUNCIONANDO
```
ProtectedRoute.jsx
├── Valida si existe token
└── Redirige a /login si no lo hay

Sidebar.jsx
├── Muestra solo si hay token
├── Menú diferente admin vs usuario
├── Botón logout funcional
└── Muestra username y rol actual
```

#### Páginas (`src/pages/`) - PARCIALMENTE COMPLETADAS

**Login.jsx** ✅
- Estilos modernos aplicados
- Captura username/password
- Hace POST a /api/token/
- Guarda token + username + is_staff
- Obtiene datos con GET /api/auth/user/
- Redirige según rol

**Register.jsx** ✅
- Estilos modernos aplicados
- Validaciones básicas
- Hace POST a /api/register/
- Muestra errores
- Redirige a login

**Dashboard.jsx** ✅
- Vista diferenciada admin/usuario
- Carga productos y pedidos
- Muestra métricas en cards
- Tablas con datos

**Inventario.jsx** ⚠️ NECESITA ESTILOS
```javascript
- Tabla HTML cruda (sin estilos)
- Solo muestra: nombre, cantidad
- NO tiene: tipo, categoría, stock_min, ubicación
- NO tiene botones: editar, eliminar, agregar
- NO tiene buscador/filtros
```

**Pedidos.jsx** ⚠️ NECESITA ESTILOS
```javascript
- Botones sin estilos
- Tabla HTML cruda
- Filtros sin estilos
- NO tiene: búsqueda, paginación
- NO tiene: formulario para crear pedido
```

#### App.jsx - ✅ FUNCIONANDO
```
✅ BrowserRouter
✅ UserProvider (context global)
✅ Rutas públicas (login, register)
✅ Rutas protegidas (con ProtectedRoute)
✅ Sidebar solo se muestra si hay token
```

#### Styles (`src/styles/theme.js`) - ✅ FUNCTIONANDO
```
colors:
├── primary: #1e293b (azul oscuro)
├── secondary: #0f172a
├── accent: #3b82f6 (azul)
├── accent2: #10b981 (verde)
├── danger: #ef4444 (rojo)
├── warning: #f59e0b (naranja)
├── light: #f1f5f9
└── text: #ffffff

styles:
├── container, row (flex layouts)
├── card, cardAdmin, cardSuccess, cardWarning (tarjetas)
├── button, buttonPrimary, buttonDanger, buttonSuccess (botones)
├── input (inputs)
├── table, th, td (tablas)
└── h1, h2, h3 (títulos)

combineStyles() → Función para mezclar estilos
```

---

## 🎨 PARTE 2: QUÉ NECESITA ESTILOS (SIN DAÑAR)

### PRIORITARIO (Alta visibilidad)

1. **Inventario.jsx** ⚠️ TABLA CRUDA
   - [ ] Aplicar estilos a tabla
   - [ ] Agregar columnas: tipo, categoría, mínimo, ubicación
   - [ ] Agregar color si bajo stock
   - [ ] Botones: editar, eliminar, ver detalles
   - [ ] Buscador por nombre
   - [ ] Filtro por categoría

2. **Pedidos.jsx** ⚠️ BOTONES Y FILTROS SIN ESTILOS
   - [ ] Aplicar estilos a botones de filtro
   - [ ] Aplicar estilos a tabla
   - [ ] Agregar columnas: usuario, fecha, estado visual
   - [ ] Agregar formulario para crear pedido
   - [ ] Estados con colores: PENDIENTE (naranja), APROBADO (verde), RECHAZADO (rojo)

### SECUNDARIO (Mejora funcionalidad)

3. **Formularios para crear/editar**
   - [ ] Crear Modal reutilizable
   - [ ] Formulario para agregar Producto
   - [ ] Formulario para crear Pedido
   - [ ] Validaciones frontend

4. **Búsqueda y Filtros**
   - [ ] Input de búsqueda global
   - [ ] Filtros por categoría/estado
   - [ ] Paginación

5. **Notificaciones**
   - [ ] Toast para éxito/error
   - [ ] Reemplazar alerts()

---

## 🔒 PARTE 3: ARCHIVOS QUE NO SE DEBEN TOCAR

```
BACKEND (NO MODIFICAR):
├── inventario/models.py         → Estructura BD correcta
├── inventario/serializers.py    → Serialización OK
├── inventario/views.py          → Lógica backend OK
├── sigirl/urls.py               → Rutas OK
├── sigirl/settings.py           → Configuración OK
└── sigirl/wsgi.py, asgi.py      → Deployment OK

FRONTEND (NO MODIFICAR):
├── src/services/api.js          → Interceptor funcionando
├── src/context/UserContext.jsx  → Context OK
├── src/components/ProtectedRoute.jsx → Protección OK
├── src/components/Sidebar.jsx   → Sidebar con roles OK
├── src/pages/Login.jsx          → Login OK
├── src/pages/Register.jsx       → Register OK
├── src/pages/Dashboard.jsx      → Dashboard OK
├── src/App.jsx                  → App OK
├── src/styles/theme.js          → Theme OK
└── src/main.jsx, index.css      → Setup OK
```

---

## ✅ PARTE 4: CHECKLIST DE MODIFICACIONES SEGURAS

### PARA AGREGAR ESTILOS (SIN ROMPER):

✅ **Inventario.jsx**
- Importar: `import { styles, colors, combineStyles } from "../styles/theme";`
- Envolver contenido en: `<div style={styles.container}>`
- Aplicar estilos de tabla a `<table>`, `<th>`, `<td>`
- Agregar botones con estilos
- Usar `colors.warning` para bajo stock

✅ **Pedidos.jsx**
- Importar: `import { styles, colors, combineStyles } from "../styles/theme";`
- Envolver contenido en: `<div style={styles.container}>`
- Reemplazar botones con estilos primarios/peligro
- Aplicar estilos a tabla
- Agregar colores a estados (naranja=pendiente, verde=aprobado, rojo=rechazado)

✅ **Modal/Formulario nuevo (crear archivo)**
- `src/components/FormProducto.jsx` o similar
- Usar inputs con estilos
- Usar botones con estilos
- NO modificar models/serializers/views

✅ **Toast/Notificaciones (crear archivo)**
- `src/components/Toast.jsx`
- Usar componente en lugar de alert()
- Context para manejar notificaciones global

---

## 📊 PARTE 5: FLUJOS ACTUALES QUE FUNCIONAN

```
FLUJO AUTENTICACIÓN:
1. Usuario sin token → /login (sin Sidebar)
2. Ingresa credenciales → POST /api/token/
3. Obtiene JWT → localStorage.token
4. GET /api/auth/user/ → obtiene is_staff
5. Guarda en localStorage + UserContext
6. Redirecciona según rol
7. Sidebar aparece con menú del rol

FLUJO DASHBOARD:
1. GET /api/productos/ (con token)
2. GET /api/pedidos/ (si es admin)
3. Calcula métricas
4. Renderiza views diferenciadas

FLUJO INVENTARIO:
1. GET /api/productos/
2. Muestra tabla (AHORA: cruda → NECESITA: estilos)

FLUJO PEDIDOS:
1. GET /api/pedidos/
2. Filtra por estado
3. Actualiza con PATCH (AHORA: sin estilos → NECESITA: estilos)
```

---

## 🚨 ERRORES QUE PUEDEN OCURRIR SI SE MODIFICA MAL

```
❌ Tocar /api/token/ → JWT se rompe
❌ Cambiar models.py → Migraciones necesarias
❌ Tocar interceptor request → Token no se envía
❌ Cambiar isAdmin logic → Roles se rompen
❌ Eliminar ProtectedRoute → Rutas públicas sin protección
❌ Modificar serializers → API devuelve datos incorrectos
```

---

## 📈 VERSIÓN ACTUAL

**Backend:** Django 6.0.4 + DRF + SimpleJWT
**Frontend:** React + Axios + React Router
**DB:** SQLite

**Estado:** ✅ Funcional 90%
**Necesita:** 🎨 Estilos en 2 páginas + funcionalidad agregar/editar

