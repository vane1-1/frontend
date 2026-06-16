const express = require('express');
const cors = require('cors');
const estadosRoutes = require('./routes/estados');
const generoRoutes = require('./routes/genero');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/estados', estadosRoutes);
app.use('/genero', generoRoutes);

app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

app.listen(3001, () => {
    console.log('Servidor corriendo en puerto 3001');
});