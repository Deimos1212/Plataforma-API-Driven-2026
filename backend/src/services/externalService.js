const axios = require('axios');

const getWeather = async (city) => {

    const response = await axios.get(
        `https://wttr.in/${city}?format=j1`
    );

    const weather =
        response.data.current_condition[0];

    return {
        city,
        temperature: weather.temp_C,
        humidity: weather.humidity,
        pressure: weather.pressure,
        description:
            weather.weatherDesc[0].value
    };
};

const getExchangeRate = async (base) => {

    const response = await axios.get(
        `https://open.er-api.com/v6/latest/${base}`
    );

    return {
        base: response.data.base_code,
        GTQ: response.data.rates.GTQ,
        EUR: response.data.rates.EUR,
        MXN: response.data.rates.MXN
    };

};

const getNews = async (topic) => {

    const response = await axios.get(
        `https://api.spaceflightnewsapi.net/v4/articles/?search=${topic}`
    );

    return response.data.results.slice(0, 5);

};

module.exports = {
    getWeather,
    getExchangeRate,
    getNews
};