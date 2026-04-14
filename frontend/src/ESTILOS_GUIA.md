# 🎨 Guía de Estilos - SIGIRL Frontend

## Estructura Creada

### 1. **Theme System** (`src/styles/theme.js`)
- **colors**: Paleta de colores centralizada
- **styles**: Estilos reutilizables (cards, botones, inputs, tablas, etc.)
- **combineStyles()**: Función para combinar estilos

### 2. **User Context** (`src/context/UserContext.jsx`)
- Maneja datos del usuario globalmente
- Detecta si es admin o usuario normal
- Accesible desde cualquier componente con `useContext(UserContext)`

### 3. **Componentes Mejorados**

| Componente | Cambios |
|-----------|---------|
| **Login.jsx** | ✅ Estilos modernos, captura de datos de usuario |
| **Register.jsx** | ✅ Estilos, validaciones, mensajes de error |
| **Sidebar.jsx** | ✅ Menú diferenciado admin/usuario, muestra rol actual |
| **Dashboard.jsx** | ✅ Vista admin con tablas y métricas, vista usuario simplificada |
| **App.jsx** | ✅ UserProvider global, background mejorado |

---

## 🚀 Cómo Usar los Estilos

### Importar estilos en componentes:
```javascript
import { styles, colors, combineStyles } from "../styles/theme";

// Usar estilos individuales
<div style={styles.card}>...</div>

// Combinar estilos
<div style={combineStyles(styles.card, styles.cardSuccess)}>...</div>

// Personalizar
<button style={{...styles.button, ...styles.buttonPrimary}}>Click</button>
```

### Colores disponibles:
- `colors.primary` - Azul oscuro (#1e293b)
- `colors.accent` - Azul (#3b82f6)
- `colors.accent2` - Verde (#10b981)
- `colors.danger` - Rojo (#ef4444)
- `colors.warning` - Naranja (#f59e0b)

---

## 👤 Diferenciación Admin vs Usuario

El sistema automáticamente:
1. Obtiene `is_staff` del backend
2. Guarda en localStorage
3. Guarda en UserContext
4. Muestra/oculta componentes según rol:

```javascript
const { isAdmin } = useContext(UserContext);

{isAdmin && <AdminOnlyComponent />}
{!isAdmin && <UserOnlyComponent />}
```

---

## 📌 QUÉ NO SE TOCÓ (Funciona Correctamente)

- `api.js` - Interceptor JWT funcionando ✅
- `ProtectedRoute.jsx` - Protección OK ✅
- `views.py` - Backend OK ✅
- `urls.py` - Rutas OK ✅

---

## ⚙️ Endpoint Nuevo

**GET /api/auth/user/** (Requiere autenticación)
```json
{
  "username": "john",
  "email": "john@example.com",
  "is_staff": true,
  "is_superuser": false
}
```

---

## 🎯 Próximas Mejoras Sugeridas

1. **Tabla de Inventario editable** - Agregar botones de editar/eliminar
2. **Crear Pedidos** - Formulario para nuevos pedidos
3. **Notificaciones** - Toast o alertas mejoradas
4. **Gráficos** - Usar Chart.js para métricas
5. **Responsive Design** - Mobile-friendly

---

## ✅ Resumen Seguro

✨ Agregué estilos sin romper nada existente
✨ Sistema centralizado y fácil de mantener
✨ Diferenciación clara entre roles
✨ Todo sigue funcionando como antes
