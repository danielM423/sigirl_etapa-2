# Guía rápida para cambiar la estética visual de SIGIRL

## Esta guía es la versión simple
Aquí te dejo solo lo más importante para cambiar:
- menú
- botones
- tablas
- formularios
- colores
- fondo
- espaciado
- bordes y sombras

---

## 1. Para cambiar el menú

### Archivo principal
frontend/src/components/Sidebar.jsx

### Qué puedes cambiar
- color del menú
- tamaño del menú
- color del botón activo
- separación entre opciones
- bordes redondos
- sombras
- estilo del botón hamburguesa

### Qué NO cambiar
- rutas como /admin, /jefe, /usuario, /perfil
- logout
- lógica de role

---

## 2. Para cambiar la parte de arriba del sistema

### Archivo principal
frontend/src/components/Layout.jsx

### Aquí modificas
- saludo principal
- barra de búsqueda
- botón de ayuda
- ancho centrado del contenido
- espacio entre bloques
- fondo general del panel

### Qué NO cambiar
- handleHelpSubmit
- appendSystemAlert
- user y role

---

## 3. Para cambiar todos los colores generales

### Archivos más importantes
frontend/src/index.css
frontend/src/App.css
frontend/src/styles/theme.js

### Aquí puedes cambiar
- color del fondo general
- color de textos
- paleta verde o cualquier otra
- sombras generales
- degradados
- scrollbar
- estilo glass

---

## 4. Para cambiar botones

### Se editan en casi todas estas pantallas
frontend/src/pages/AdminDashboard.jsx
frontend/src/pages/JefeSuperiorDashboard.jsx
frontend/src/pages/UsuarioDashboard.jsx
frontend/src/pages/Inventario.jsx
frontend/src/pages/pedidos.jsx
frontend/src/pages/Login.jsx
frontend/src/pages/Register.jsx
frontend/src/pages/ProfileSettings.jsx

### Busca clases como estas
- bg-gradient-to-r
- rounded-xl
- px-5 py-3
- shadow-md
- hover:bg
- text-white

### Eso cambia
- color del botón
- tamaño del botón
- bordes
- sombra
- efecto hover

---

## 5. Para cambiar tablas

### Archivos principales
frontend/src/pages/AdminDashboard.jsx
frontend/src/pages/JefeSuperiorDashboard.jsx
frontend/src/pages/Inventario.jsx
frontend/src/pages/pedidos.jsx

### Aquí puedes cambiar
- color del encabezado
- tamaño de letra
- espacio entre columnas
- color al pasar el mouse
- badges de estado
- botones de acciones

### Qué NO cambiar
- nombres de funciones que aprueban, guardan o eliminan
- datos que vienen de pedidos, usuarios o inventario

---

## 6. Para cambiar formularios y modales

### Archivos principales
frontend/src/pages/Login.jsx
frontend/src/pages/Register.jsx
frontend/src/pages/ProfileSettings.jsx
frontend/src/pages/AdminDashboard.jsx
frontend/src/pages/JefeSuperiorDashboard.jsx
frontend/src/pages/Inventario.jsx
frontend/src/pages/pedidos.jsx

### Aquí puedes cambiar
- color del input
- borde del input
- tamaño del modal
- color del fondo del modal
- padding
- radio de bordes
- botón guardar y cancelar

### Qué NO cambiar
- handleLogin
- handleSubmit
- handleGuardarProducto
- handleGuardarPedido
- handleGuardarUsuario
- handleSave

---

## 7. Archivos más seguros para editar estética

- frontend/src/index.css
- frontend/src/App.css
- frontend/src/components/Layout.jsx
- frontend/src/components/Sidebar.jsx
- frontend/src/components/ReportPanel.jsx
- frontend/src/pages/Login.jsx
- frontend/src/pages/Register.jsx
- frontend/src/pages/ProfileSettings.jsx
- frontend/src/pages/AdminDashboard.jsx
- frontend/src/pages/JefeSuperiorDashboard.jsx
- frontend/src/pages/UsuarioDashboard.jsx
- frontend/src/pages/Inventario.jsx
- frontend/src/pages/pedidos.jsx

---

## 8. Archivos que no debes tocar si solo quieres diseño

- backend/
- sigirl/
- inventario/
- database/
- db.sqlite3
- manage.py
- frontend/src/services/api.js
- frontend/src/utils/sigirlStorage.js

---

## 9. Regla fácil para no dañar el sistema

Si solo quieres cambiar la apariencia:

### Sí toca
- className
- colores
- tamaños
- sombras
- espacios
- bordes
- iconos
- fondos

### No toques
- funciones
- rutas
- useEffect
- api
- token
- localStorage
- lógica de guardado

---

## 10. Orden recomendado para editar

1. index.css
2. Layout.jsx
3. Sidebar.jsx
4. dashboards
5. login y register
6. perfil

---

## Consejo final
Si vas a cambiar diseño, trabaja casi siempre dentro de className. Ahí puedes transformar mucho la estética sin romper nada.
