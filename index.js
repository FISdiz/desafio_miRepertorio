const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());

// Requerimiento 2: servir el HTML
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Requerimiento 3: GET - devolver todas las canciones
app.get('/canciones', (req, res) => {
    const canciones = JSON.parse(fs.readFileSync('./repertorio.json', 'utf-8'));
    res.json(canciones);
});

app.listen(PORT, console.log(`Servidor corriendo en puerto ${PORT}`));