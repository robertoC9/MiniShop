const path = require('path');
const express = require('express');
const exphbs = require('express-handlebars');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const hbs = exphbs.create({
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'views', 'partials'),
  extname: '.handlebars',
  helpers: {
    mayusculas: (text) => {
      if (text === undefined || text === null) return '';
      return String(text).toUpperCase();
    }
  }
});

app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

const tienda = {
  nombre: 'MiniShop',
  bienvenida: 'Bienvenido a MiniShop. Encuentra tus productos favoritos.'
};

const productos = [
  { id: 1, nombre: 'Camiseta', precio: 20, disponible: true },
  { id: 2, nombre: 'Taza', precio: 12, disponible: false },
  { id: 3, nombre: 'Gorra', precio: 18, disponible: true },
  { id: 4, nombre: 'Mochila', precio: 35, disponible: true }
].map((p) => ({
  ...p,
  imagen: `/images/producto-${p.id}.jpg`
}));

app.get('/', (req, res) => {
  res.render('pages/home', {
    tienda: tienda.nombre,
    bienvenida: tienda.bienvenida,
    productos,
    currentYear: new Date().getFullYear()
  });
});

app.get('/about', (req, res) => {
  res.render('pages/about', {
    tienda: tienda.nombre,
    bienvenida: tienda.bienvenida,
    currentYear: new Date().getFullYear()
  });
});

app.get('/contact', (req, res) => {
  res.render('pages/contact', {
    tienda: tienda.nombre,
    currentYear: new Date().getFullYear()
  });
});

app.post('/contact', (req, res) => {
  const nombre = (req.body && req.body.nombre) ? String(req.body.nombre).trim() : '';

  res.render('success', {
    tienda: tienda.nombre,
    nombre,
    currentYear: new Date().getFullYear()
  });
});

// 405: métodos no permitidos
app.use((req, res) => {
  res.status(405).send('Método no permitido');
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`MiniShop escuchando en http://localhost:${PORT}`);
});

module.exports = { app, server };

