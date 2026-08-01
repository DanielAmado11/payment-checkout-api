# Payment Checkout Client

Aplicación SPA desarrollada en React para consumir la API del proceso de compra.

---

# Tecnologías

- React
- TypeScript
- Redux Toolkit
- React Router
- React Hook Form
- Axios
- Vite

---

# Flujo de Compra

```
Producto

↓

Información del Cliente

↓

Información de Tarjeta

↓

Resumen de Compra

↓

Procesamiento del Pago

↓

Resultado
```

---

# Funcionalidades

- Consulta de producto.
- Visualización de stock.
- Gestión del estado mediante Redux Toolkit.
- Persistencia del flujo utilizando Local Storage.
- Formularios validados.
- Comunicación con Backend mediante Axios.
- Diseño Responsive (Mobile First).

---

# Instalación

```bash
npm install
```

Ejecutar

```bash
npm run dev
```

---

# Variables de entorno

```env
VITE_API_URL=http://localhost:3000
```

---

# Estado del proyecto

Actualmente se encuentra implementada la estructura principal de la aplicación y el flujo de compra.

Por disponibilidad de tiempo quedaron pendientes algunos ajustes visuales, mejoras de experiencia de usuario y el despliegue de la aplicación.

---

# Estructura

```
src
├── app
├── components
├── hooks
├── pages
├── routes
├── services
├── store
├── styles
└── types
```

---

# Mejoras futuras

- Optimización de UX.
- Mejoras visuales.
- Mayor cobertura de pruebas.
- Optimización de rendimiento.

---

# Autor

Daniel Lozano
