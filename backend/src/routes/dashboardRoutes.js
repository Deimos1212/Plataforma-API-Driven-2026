const express = require('express');
const router = express.Router();

const {
    getStats,
    getResumen
} = require('../controllers/dashboardController');

router.get('/stats', getStats);
router.get('/resumen', getResumen);

module.exports = router;