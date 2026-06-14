const express = require('express');
const router = express.Router();

const { getWeather } = require('../controllers/weatherController');

// GET /api/weather/london
router.get('/:city', getWeather);

module.exports = router;