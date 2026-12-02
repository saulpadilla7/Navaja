import express from 'express';

const app = express();

app.get('/', (_req, res) => {
    res.json({ mensaje: '¡Hola desde Navaja!' });
});

app.listen(3000, () => {
    console.log('Prueba en http://localhost:3000');
});
