const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// 1. Configurar Pug como motor de plantillas
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// 2. Servir la carpeta PUBLIC (Donde están tus CSS, JS e Imágenes ya procesados)
app.use(express.static(path.join(__dirname, 'public')));

// 3. Rutas
app.get('/', (req, res) => {
    // Renderiza 'views/index.pug'
    res.render('index', { 
        titulo: 'Small Giants | Le Proteine Del Domani'
    });
    
    res.render('product', { 
        titulo: 'COZZE IN SALSA GALIZIANA | Le Proteine Del Domani'
    }); 
});

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en 7http://localhost:${port}`);
});