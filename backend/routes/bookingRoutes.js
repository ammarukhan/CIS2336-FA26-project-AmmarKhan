const express = require('express');
const { validateBooking, checkAvailability } = require('../middleware/bookingValidation');
const controller = require('../controllers/bookingController');
const router = express.Router();

router.get('/api/availability', validateBooking, checkAvailability, controller.availability);
router.post('/bookings', validateBooking, checkAvailability, controller.submitBooking);
router.get('/booking-result', controller.bookingResult);

module.exports = router;
