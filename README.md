# MiniShop

MiniShop es una aplicación web de tienda construida con **Node.js**, **Express** y **Handlebars**.
Renderiza páginas dinámicas (home, about, contact) y sirve archivos estáticos (CSS e imágenes).

## Características
- Motor de vistas **Handlebars** con **layout** y **partials**.
- Rutas:
  - `GET /` - Home y listado de productos
  - `GET /about` - Acerca de
  - `GET /contact` - Formulario de contacto
  - `POST /contact` - Renderiza página de éxito
- Servir estáticos desde `public/` (CSS e imágenes).
- Frontend con lógica en JS (mostrar/ocultar, buscador, modo oscuro, filtros).

## Estructura del proyecto
```txt
MiniShop/
├─ package.json                       # Dependencias y scripts (root)
├─ server.js                          # Entry point/servidor Express (raíz)
├─ app.js                             # Configuración de Express/Handlebars y rutas (raíz)
├─ backend/                           # Servidor/paquete alternativo (parece duplicación)
│  ├─ package.json
│  ├─ package-lock.json
│  └─ server.js
├─ frontend/                          # Frontend estático (HTML/CSS/JS)
│  ├─ index.html
│  ├─ app.js
│  └─ style.css
├─ public/                            # Assets estáticos servidos por Express
│  ├─ styles.css
│  └─ images/
│     ├─ fondo.jpg
│     ├─ about.jpg
│     ├─ producto-1.jpg
│     ├─ producto-2.jpg
│     ├─ producto-3.jpg
│     └─ producto-4.jpg
└─ views/                             # Vistas Handlebars
   ├─ layouts/
   │  └─ main.handlebars             # Layout base (navbar + contenido + footer)
   ├─ pages/
   │  ├─ home.handlebars            # Lista de productos
   │  ├─ about.handlebars
   │  └─ contact.handlebars
   ├─ partials/
   │  ├─ navbar.handlebars
   │  └─ footer.handlebars
   └─ success.handlebars           # Página de éxito tras enviar el formulario
```

## Requisitos
- Node.js (recomendado LTS)

## Instalación y ejecución (desde la raíz)
```bash
npm install
npm start
```

- El servidor normalmente escucha en:
  - `http://localhost:3000`
  - o el puerto definido por `process.env.PORT`.

## Flujo de la página de contacto
1. `GET /contact` muestra un formulario.
2. El formulario envía `POST /contact` con el campo `nombre`.
3. `success.handlebars` muestra el mensaje de agradecimiento (utiliza el helper `mayusculas` cuando existe `nombre`).

## Assets
- CSS principal: `public/styles.css` (servido en `/styles.css`)
- Imágenes: `public/images/*` (servidas en `/images/...`)

## Notas
- Existe duplicación aparente de servidor en `backend/` y en la raíz. El `package.json` de la raíz suele controlar el arranque.

