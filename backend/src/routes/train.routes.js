const express = require('express');
const router = express.Router();
const trainController = require('../controllers/train.controller');

router.get('/search', trainController.searchTrains);
router.get('/all', trainController.getAllTrains);
router.get('/:id/route', trainController.getRoute);
router.get('/:id/availability', trainController.getAvailability);

module.exports = router;
