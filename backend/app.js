const dashboardRoutes =
require('./src/routes/dashboardRoutes');
const externalRoutes =
require('./src/routes/externalRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/docs/swagger');
require('dotenv').config();
const connectDB = require('./src/config/database');
const {
    connectRabbitMQ
} = require('./src/config/rabbitmq');
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const path = require('path');
const userRoutes = require('./src/routes/userRoutes');
const app = express();

app.use(cors());
app.use(compression());
app.use(express.json());
app.use(
    '/uploads',
    express.static(path.join(__dirname, 'uploads'))
);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);
app.use('/api/external', externalRoutes);
app.get('/', (req, res) => {
    res.json({
        message: 'API Plataforma API-Driven funcionando'
    });
});

const PORT = 3000;

connectDB();

connectRabbitMQ();

app.listen(PORT, () => {
    console.log(
        `Servidor corriendo en puerto ${PORT}`
    );
});
