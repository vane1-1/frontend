const express = require('express');
const router = express.Router();
const conexion = require('../database/db');

router.get('/', (req, res) => {

    conexion.query(
        'SELECT * FROM Genero',
        (error, resultados) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json(resultados);

        }
    );

});

router.post('/', (req, res) => {

    const { genero } = req.body;

    conexion.query(
        'INSERT INTO Genero (genero) VALUES (?)',
        [genero],
        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: 'Género agregado'
            });

        }
    );

});

router.put('/:id', (req, res) => {

    const id = req.params.id;
    const { genero } = req.body;

    conexion.query(
        'UPDATE Genero SET genero = ? WHERE idGenero = ?',
        [genero, id],
        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: 'Género actualizado'
            });

        }
    );

});

router.delete('/:id', (req, res) => {

    const id = req.params.id;

    conexion.query(
        'DELETE FROM Genero WHERE idGenero = ?',
        [id],
        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: 'Género eliminado'
            });

        }
    );

});

module.exports = router;