const express = require('express');
const router = express.Router();

const {
    getWeather,
    getExchangeRate,
    getNews
} = require('../controllers/externalController');

router.get('/weather/:city', getWeather);

router.get(
    '/exchange/:base',
    getExchangeRate
);

router.get(
    '/news/:topic',
    getNews
);

module.exports = router;