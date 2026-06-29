const externalService = require('../services/externalService');

const getWeather = async (req, res) => {

    try {

        const city = req.params.city;

        const data =
            await externalService.getWeather(city);

        res.status(200).json(data);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getExchangeRate = async (req, res) => {

    try {

        const base = req.params.base;

        const data =
            await externalService.getExchangeRate(base);

        res.status(200).json(data);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getNews = async (req, res) => {

    try {

        const topic = req.params.topic;

        const data =
            await externalService.getNews(topic);

        res.status(200).json(data);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getWeather,
    getExchangeRate,
    getNews
};