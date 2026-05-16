const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const auth = require('../middleware/auth');

router.post('/', auth, bookingController.bookTicket);
router.get('/pnr/:pnr', bookingController.getPnrStatus);//no auth since anyone can check PNR status
router.get('/my', auth, bookingController.getMyBookings);
router.put('/:id/cancel', auth, bookingController.cancelBooking);

module.exports = router;
