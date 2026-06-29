const logger =
require('../config/logger');
const User = require('../models/User');
const externalService = require('../services/externalService');
const redisClient =
require('../config/redis');

const getStats = async (req, res) => {
    try {

        const totalUsuarios =
            await User.countDocuments();

        res.status(200).json({
            totalUsuarios
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
const getResumen = async (req, res) => {
    try {

        const totalUsuarios =
    await User.countDocuments();

const totalAdmins =
    await User.countDocuments({
        role: 'admin'
    });

const totalUsers =
    await User.countDocuments({
        role: 'user'
    });

logger.info(
    'Resumen consultado'
);

        let clima;

const climaCache =
    await redisClient.get('clima_guatemala');

if (climaCache) {

    console.log('Clima obtenido desde Redis');

    clima = JSON.parse(climaCache);

} else {

    console.log('Clima obtenido desde API');

    clima =
        await externalService.getWeather('guatemala');

    await redisClient.set(
        'clima_guatemala',
        JSON.stringify(clima),
        {
            EX: 60
        }
    );

}

        const cambio =
            await externalService.getExchangeRate('USD');

        res.status(200).json({
    usuarios: totalUsuarios,

    admins: totalAdmins,

    users: totalUsers,

    clima: {
        city: clima.city,
        temperature: clima.temperature
    },

    dolar: {
        GTQ: cambio.GTQ
    }
});

    } catch (error) {

        logger.error(error.message);

        res.status(500).json({
            message: error.message
        });

    }
};
module.exports = {
    getStats,
    getResumen
};