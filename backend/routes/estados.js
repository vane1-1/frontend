const express = require('express');
const router = express.Router();
const conexion = require('../database/db');

router.get('/', (req, res) => {

    conexion.query(
        'SELECT * FROM CEstados',
        (error, resultados) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json(resultados);
        }
    );

});

router.post('/', (req, res) => {

    const { nombre } = req.body;

    conexion.query(
        'INSERT INTO CEstados (nombre) VALUES (?)',
        [nombre],
        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: 'Estado agregado correctamente'
            });
        }
    );

});

router.put('/:id', (req, res) => {

    const id = req.params.id;
    const { nombre } = req.body;

    conexion.query(
        'UPDATE cestados SET nombre = ? WHERE idEstado = ?',
        [nombre, id],
        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: 'Estado actualizado'
            });

        }
    );

});

router.delete('/:id', (req, res) => {

    const id = req.params.id;

    conexion.query(
        'DELETE FROM CEstados WHERE idEstado = ?',
        [id],
        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: 'Estado eliminado'
            });

        }
    );

});

module.exports = router;