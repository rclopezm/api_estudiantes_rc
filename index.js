const express = require('express');
const app = express();

app.use(express.json());

// Datos quemados
let estudiantes = [
    {
        id: 1,
        nombre: "Ana Martínez",
        edad: 18,
        carrera: "Desarrollo de Software"
    },
    {
        id: 2,
        nombre: "Luis Gómez",
        edad: 20,
        carrera: "Diseño Gráfico"
    }
];

// GET ALL
app.get('/estudiantes', (req, res) => {
    res.status(200).json(estudiantes);
});

// GET BY ID
app.get('/estudiantes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const estudiante = estudiantes.find(e => e.id === id);

    if (!estudiante) {
        return res.status(404).json({
            mensaje: "Estudiante no encontrado"
        });
    }

    res.status(200).json(estudiante);
});

// POST
app.post('/estudiantes', (req, res) => {

    const { nombre, edad, carrera } = req.body;

    if (!nombre || !edad || !carrera) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    const nuevoEstudiante = {
        id: estudiantes.length > 0
            ? estudiantes[estudiantes.length - 1].id + 1
            : 1,
        nombre,
        edad,
        carrera
    };

    estudiantes.push(nuevoEstudiante);

    res.status(201).json({
        mensaje: "Estudiante agregado correctamente",
        estudiante: nuevoEstudiante
    });
});

// PUT
app.put('/estudiantes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const estudiante = estudiantes.find(e => e.id === id);

    if (!estudiante) {
        return res.status(404).json({
            mensaje: "Estudiante no encontrado"
        });
    }

    const { nombre, edad, carrera } = req.body;

    estudiante.nombre = nombre || estudiante.nombre;
    estudiante.edad = edad || estudiante.edad;
    estudiante.carrera = carrera || estudiante.carrera;

    res.status(200).json({
        mensaje: "Estudiante actualizado correctamente",
        estudiante
    });
});

// DELETE
app.delete('/estudiantes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = estudiantes.findIndex(e => e.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Estudiante no encontrado"
        });
    }

    const eliminado = estudiantes.splice(indice, 1);

    res.status(200).json({
        mensaje: "Estudiante eliminado correctamente",
        estudiante: eliminado[0]
    });
});

// Puerto
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});