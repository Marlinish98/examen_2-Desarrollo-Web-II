const express = require('express');
const cors = require('cors');
const Productos = require('./Modelos/Product');
const sequelize = require('./db/Conexion');

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

app.get('/promedioCategoria', async (req, res) => {
    try {
        const result = await Productos.findAll({
            attributes: [
                'categoryCode',
                [sequelize.fn('AVG', sequelize.col('value')), 'promedioCategoria']
            ],
            group: ['categoryCode']
        });

        res.status(200).json({
            message: 'Promedio de productos por categoría',
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener el promedio por categoría',
            error: error.message
        });
    }
});


app.get('/productos_marcas', async (req, res) => {
    try {
        const result = await Productos.findAll({
            attributes: [
                'brandCode',
                [sequelize.fn('COUNT', sequelize.col('brandCode')), 'cantidadProductos']
            ],
            group: ['brandCode']
        });

        res.status(200).json({
            message: 'Productos por marca encontrados',
            data: result
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener la cantidad por marca',
            error: error.message
        });
    }
});
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});