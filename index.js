const express = require('express');
const path = require('path');

const server = express();
const port = 3000;

server.get('/', (req, res) => {
    res.send('Hola, bienvenidos a la panaderia rico pan');
});

server.get('/productos', (req, res) => {
    res.json([
        { id: 1, nombre: 'Pan', precio: 2500 },
        { id: 2, nombre: 'Buñuelo', precio: 1500 },
        { id: 3, nombre: 'Pandequeso', precio: 3000 }
    ]);
});

server.get('/catalogo', (req, res) => {
    res.sendFile(path.join(__dirname, 'catalogo.html'));
});

server.listen(port, () => {
    console.log(`El servidor esta corriendo en el puerto http://localhost:${port}`);
});