const { fetchWeather } = require('../services/weatherService');

exports.getWeather = async (req, res) => {
  try {
    const city = req.params.city;

    if (!city) {
      return res.status(400).json({ error: 'City is required' });
    }

    const data = await fetchWeather(city);

    res.json(data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
};