const axios = require('axios');

exports.fetchWeather = async (city) => {
  try {
    const apiKey = process.env.WEATHER_API_KEY;

    const url = `https://api.weatherapi.com/v1/current.json?key=21e58d2d13da4f7e8df113119260105&q=${city}`;

    const response = await axios.get(url);

    return {
      city: response.data.location.name,
      region: response.data.location.region,
      country: response.data.location.country,
      temperature: response.data.current.temp_c,
      condition: response.data.current.condition.text,
      humidity: response.data.current.humidity,
      wind: response.data.current.wind_kph
    };

  } catch (error) {
    console.error("API ERROR:", error.response?.data || error.message);
    throw error;
  }
};