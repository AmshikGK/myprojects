const express = require('express');
const router = express.Router();
const bookingController = require('../user_controller/booking_controller');

// Route to create a new booking
router.post('/createBooking', bookingController.createBooking);

// Route to get all bookings
router.get('/getAllBookings', bookingController.getAllBookings);

// Route to get a booking by ID
router.get('/getBookingById/:id', bookingController.getBookingById);

// Route to update a booking by ID
router.put('/updateBooking/:id', bookingController.updateBooking);

// Route to delete a booking by ID
router.delete('/deleteBooking/:id', bookingController.deleteBooking);
// router.get('/getBookingCount/:serviceProviderId', bookingController.getBookingCount);
router.get('/getBookingCount/:serviceProviderId', bookingController.getBookingCount);

// Route to get bookings by user ID
router.get('/getBookingsByUserId/:userId', bookingController.getBookingsByUserId);

router.get('/total-bookings', async (req, res) => {
    try {
        const totalBookings = await Booking.countDocuments({});
        res.status(200).json({ totalBookings });
    } catch (err) {
        console.error('Error fetching total bookings:', err.message);
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;
