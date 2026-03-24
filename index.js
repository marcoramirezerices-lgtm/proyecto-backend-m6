const express = require('express');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar carpeta para archivos estáticos (HTML, fotos, etc)
app.use(express.static(path.join(__dirname, 'public')));

// Registrar cada visita en un archivo log.txt
app.use((req, res, next) => {
    const logEntry = `${new Date().toLocaleString()} - Ruta visitada: ${req.url}\n`;
    fs.appendFile(path.join(__dirname, 'logs', 'log.txt'), logEntry, (err) => {
        if (err) console.log('Error al escribir el log');
    });
    next();
});

// Rutas principales
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

app.get('/status', (req, res) => {
    res.json({ mensaje: 'Todo ok', puerto: PORT });
});

app.listen(PORT, () => {
    console.log('El servidor está corriendo en el puerto ' + PORT);
});