const express = require('express');
const router = express.Router();
const { getAllVehicles, createVehicle } = require('../controllers/vehicle.controller');

router.get('/', getAllVehicles);
router.post('/', createVehicle);

module.exports = router;
