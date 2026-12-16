# 🌿 Mi Alacena

### Organiza tu hogar, simplifica tu día.

Mi Alacena es una aplicación web desarrollada con Angular y Firebase que permite organizar el inventario del hogar, administrar categorías y espacios, gestionar listas de compras y consultar un historial de compras completadas.

Su objetivo es facilitar la organización doméstica mediante una interfaz intuitiva, funcional y visualmente agradable.

---

## ✨ Características principales

### 🏡 Dashboard

- Resumen de productos registrados.
- Cantidad de espacios del hogar.
- Productos próximos a caducar.
- Listas de compras pendientes.

### 📦 Inventario

- Registro de productos.
- Edición y eliminación de productos.
- Control de cantidades.
- Organización por categorías y espacios.
- Búsqueda y filtros.
- Seguimiento de fechas de caducidad.

### 🗂️ Categorías

- Categorías predeterminadas.
- Creación de categorías personalizadas.
- Edición y eliminación de categorías personalizadas.
- Iconografía SVG.

### 🏠 Espacios del hogar

- Organización de productos por espacios.
- Espacios predeterminados.
- Creación y administración de espacios personalizados.

### 🛒 Lista de compras

- Creación de listas.
- Registro de productos y cantidades.
- Edición de productos.
- Seguimiento de productos adquiridos.
- Incorporación de productos al inventario.

### 📋 Historial

- Consulta de listas completadas.
- Visualización de productos adquiridos.
- Registro de cantidades.
- Identificación de productos incorporados al inventario.

### 🔐 Autenticación

- Registro de usuarios.
- Inicio y cierre de sesión.
- Protección de rutas.
- Almacenamiento de información individual por usuario.

---

## 📸 Capturas de pantalla

### Inicio

![Dashboard](screenshots/inicio.png)

### Inventario

![Inventario](screenshots/inventario.png)

### Categorías

![Categorías](screenshots/categorias.png)

### Espacios del hogar

![Espacios](screenshots/espacios.png)

### Lista de compras

![Lista de compras](screenshots/lista-compras.png)

### Historial

![Historial](screenshots/historial.png)

## 🛠️ Tecnologías utilizadas

| Tecnología              | Uso                                 |
| ----------------------- | ----------------------------------- |
| Angular 22              | Framework principal                 |
| TypeScript              | Lenguaje de programación            |
| HTML5                   | Estructura                          |
| CSS3                    | Diseño y estilos                    |
| Firebase Authentication | Autenticación                       |
| Cloud Firestore         | Base de datos                       |
| AngularFire             | Integración de Firebase con Angular |
| Git                     | Control de versiones                |
| GitHub                  | Repositorio del proyecto            |

---

## 🎨 Diseño

La interfaz utiliza una identidad visual inspirada en la naturaleza y el estilo cottagecore.

**Características del diseño:**

- Paleta de colores suaves y naturales.
- Elementos botánicos.
- Iconografía SVG.
- Tipografía Cormorant Garamond y Lato.
- Diseño adaptable a diferentes tamaños de pantalla.

---

## ⚙️ Instalación y ejecución

### Requisitos previos

- Node.js
- npm
- Angular CLI
- Una cuenta de Firebase

### 1. Clonar el repositorio

```bash
git clone https://github.com/sandracastibel/mi-alacena.git
```

### 2. Entrar al directorio

```bash
cd mi-alacena
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar Firebase

Crea un proyecto en Firebase y habilita:

- Authentication con correo electrónico y contraseña.
- Cloud Firestore.

Configura las credenciales de tu aplicación web de Firebase en la inicialización de Firebase del proyecto.

Configura también las reglas de seguridad de Firestore para que cada usuario únicamente pueda consultar y modificar su propia información.

**Importante:** No publiques claves privadas, archivos de cuentas de servicio ni credenciales administrativas.

### 5. Ejecutar la aplicación

```bash
ng serve -o
```

La aplicación estará disponible en:

```text
http://localhost:4200/
```

---

## 📁 Estructura del proyecto

```text
src/
└── app/
    ├── core/
    │   ├── guards/
    │   └── services/
    │
    ├── features/
    │   ├── auth/
    │   │   ├── login/
    │   │   └── register/
    │   │
    │   ├── categories/
    │   ├── dashboard/
    │   ├── history/
    │   ├── inventory/
    │   ├── shopping-list/
    │   └── spaces/
    │
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts
```

---

## 🚀 Compilación para producción

Para generar la versión de producción:

```bash
ng build
```

Los archivos generados se encuentran en el directorio `dist/`.

---

## 👩‍💻 Autora

Proyecto desarrollado como parte de mi portafolio de desarrollo web, con el propósito de aplicar conocimientos de Angular, TypeScript, Firebase y desarrollo de aplicaciones web.

**GitHub:** [@sandracastibel](https://github.com/sandracastibel)

---

## 📌 Estado del proyecto

**Primera versión publicada.**

Mi Alacena continúa siendo un proyecto en desarrollo y puede recibir mejoras y nuevas funcionalidades.
