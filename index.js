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

// Requerimiento 3 y 5: POST - agregar una canción
app.post('/canciones', (req, res) => {
    const nuevaCancion = req.body;
    const canciones = JSON.parse(fs.readFileSync('./repertorio.json', 'utf-8'));
    canciones.push(nuevaCancion);
    fs.writeFileSync('./repertorio.json', JSON.stringify(canciones, null, 2));
    res.json('Canción agregada');
});

// Requerimiento 3 y 4: DELETE - eliminar una canción por id
app.delete('/canciones/:id', (req, res) => {
    const id = req.params.id;
    const canciones = JSON.parse(fs.readFileSync('./repertorio.json', 'utf-8'));
    const cancionesFiltradas = canciones.filter(c => c.id != id);
    fs.writeFileSync('./repertorio.json', JSON.stringify(cancionesFiltradas, null, 2));
    res.json('Canción eliminada');
});

// Requerimiento 3 y 4: PUT - editar una canción por id
app.put('/canciones/:id', (req, res) => {
    const id = req.params.id;
    const cancionEditada = req.body;
    const canciones = JSON.parse(fs.readFileSync('./repertorio.json', 'utf-8'));

    const index = canciones.findIndex(c => c.id == id);
    canciones[index] = cancionEditada;

    fs.writeFileSync('./repertorio.json', JSON.stringify(canciones, null, 2));
    res.json('Canción editada');
});