const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// 1. Configurar Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// ESTA ES LA LÍNEA QUE NECESITAS PARA EL FORMATO HUMANO
app.locals.pretty = true; 

// 2. Servir la carpeta PUBLIC
app.use(express.static(path.join(__dirname, 'public')));

// 3. Rutas (Volvemos a lo que tenías, pero corregido)
app.get('/', (req, res) => {
    res.render('index');
});

// Creamos la ruta de producto aparte para que no rompa la de inicio
app.get('/product', (req, res) => {
    res.render('product');
});

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});