# 💻 TiendaLaptops

Proyecto de tarea de clase para la materia **Programación Full Stack**.  
El sitio muestra un catálogo de laptops obtenido desde una **API pública**, con estilos aplicados con **Bootstrap** y cuenta con 2 páginas: **Inicio y Acerca De**.

---

## 🚀 Tecnologías empleadas

- **React** — Biblioteca principal para construir la interfaz.  
- **Vite** — Plantilla del proyecto utilizada para iniciar la aplicación.  
- **React Router DOM** — Manejo de rutas entre las páginas.  
- **React Bootstrap** — Estilos y componentes responsivos basados en Bootstrap.

---

## 🧩 Estructura del proyecto

```bash
├── components
│   ├── common
│   │   └── NavbarTienda.jsx       # Barra de navegación con carrito
│   └── inicio
│       ├── CardProducto.jsx       # Componente de cada tarjeta de laptop
│       └── ContainerProductos.jsx # Grid de productos + modal de detalle
├── App.jsx                        # App que maneja Rutas y Estado Global 
├── main.jsx                       # Punto de entrada de la aplicación
└── pages
    ├── Acerca.jsx                 # Página "Acerca de"
    └── Inicio.jsx                 # Página de inicio que muestra catálogo
```

**Descripción de carpetas:**
- `components/common/` → Componentes reutilizables en toda la app (en este caso, la barra de navegación).  
- `components/inicio/` → Componentes específicos de la página de inicio (como las cards, el grid y el modal).  
- `pages/` → Páginas principales del sitio (Inicio y Acerca de).  

---

## ⚙️ Ejecución del proyecto

1. Instalar dependencias:  
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Abrir el proyecto en el navegador en la URL indicada (por defecto, http://localhost:5173).

---

# 📦 Flujo de datos del proyecto

## 1. App.jsx
- Mantiene el **estado global del carrito** (`carrito` y `setCarrito`).
- Pasa ese estado a los componentes que lo necesitan.

## 2. NavbarTienda.jsx
- Recibe el carrito y su setter.
- Muestra un **botón con contador** que suma todas las cantidades de los productos en el carrito.
- Al hacer clic, abre un **modal** que contiene `Carrito.jsx`, donde se pueden ver los productos y eliminarlos.

## 3. Carrito.jsx
- Muestra los productos que están en el carrito con:
  - Título y cantidad  
  - Precio total por producto  
  - Botón para eliminar
- Calcula automáticamente el **total de la compra**.

## 4. Inicio.jsx → ContainerProductos.jsx
- Hace un **fetch** a la API de laptops (https://dummyjson.com/products/category/laptops) y guarda los productos en estado.
- Renderiza un **grid de CardProducto.jsx** con cada laptop.
- Cada tarjeta tiene:
  - Botón **Comprar** → agrega el producto al carrito (si ya está, incrementa la cantidad).
  - Botón **Más info** → abre un modal con información detallada del producto, desde donde también se puede agregar al carrito.

## 5. Acerca.jsx
- Solo muestra información sobre la tienda.
- No interactúa con el carrito.

---

**Idea general:**  
- El **estado centralizado** en App.jsx asegura que el carrito siempre esté sincronizado.
- Cualquier acción de agregar o eliminar productos actualiza ese estado y todos los componentes que lo usan (Navbar y modales) reflejan los cambios de inmediato.
- Así se mantiene un flujo de datos simple y predecible.

---

## 👨‍💻 Desarrollado por

**Matías Marfurt**  
Estudiante de *Bachillerato EMT Informática (2025)*.
