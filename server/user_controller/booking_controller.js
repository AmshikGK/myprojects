const Booking = require('../models/booking_model');
const mongoose = require('mongoose');
// const ObjectId = mongoose.Types.ObjectId

// Create a new booking
exports.createBooking = async (req, res) => {
  try {
    const { serviceProviderId, userId, packageId, amount, ...rest } = req.body;

    if (!serviceProviderId) {
      return res.status(400).json({ message: 'Service provider is missing' });
    }

    // Save booking to database with serviceProviderId
    const newBooking = new Booking({
      serviceProviderId,
      userId,
      packageId,
      amount,
      ...rest
    });

    await newBooking.save();
    res.status(201).json({ message: 'Booking created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};







// Get all bookings
// Example backend controller logic to filter bookings by serviceProviderId
exports.getAllBookings = async (req, res) => {
  const { serviceProviderId } = req.query;

  try {
    const bookings = await Booking.find({ serviceProviderId }).sort({ createdAt: -1 });
    res.status(200).json({ data: bookings });
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings", error: err.message });
  }
};


// Get a single booking by ID
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Update a booking by ID
exports.updateBooking = async (req, res) => {
  try {
    const { status, serviceDate, serviceTime } = req.body;

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (status) booking.status = status;
    if (serviceDate) booking.serviceDate = serviceDate;
    if (serviceTime) booking.serviceTime = serviceTime;

    booking.updatedAt = Date.now();

    await booking.save();
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Delete a booking by ID
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.status(200).json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get bookings by user ID
exports.getBookingsByUserId = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }

    const bookings = await Booking.find({ userId });
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};


exports.getBookingCount = async (req, res) => {
  const { serviceProviderId } = req.params;

  try {
    // Validate if serviceProviderId is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(serviceProviderId)) {
      console.error('Invalid service provider ID:', serviceProviderId);
      return res.status(400).json({ message: 'Invalid service provider ID' });
    }

    // Log the serviceProviderId to verify its value
    console.log('Service Provider ID:', serviceProviderId);

    // Query the count of bookings for the given service provider
    const count = await Booking.countDocuments({ serviceProviderId: new mongoose.Types.ObjectId(serviceProviderId) });

    // Log the count to debug
    console.log('Booking Count:', count);

    // Send the count in the response
    res.json({ count });
  } catch (error) {
    console.error('Error fetching booking count:', error.message);
    res.status(500).json({ message: 'Error fetching booking count' });
  }
};



