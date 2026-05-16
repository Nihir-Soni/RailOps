const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const auth = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

router.use(auth);
router.use(roleGuard('admin'));

router.get('/analytics', adminController.getAnalytics);
router.get('/bookings', adminController.getBookings);
router.post('/trains', adminController.createTrain);
router.put('/trains/:id', adminController.updateTrain);

module.exports = router;
