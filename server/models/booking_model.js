// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;

// const bookingSchema = new Schema({
//   fullName: {
//     type: String,
//     required: true,
//   },
//   emailAddress: {
//     type: String,
//     required: true,
//   },
//   phoneNumber: {
//     type: String,
//     required: true,
//   },
//   serviceDate: {
//     type: Date,
//     required: true,
//   },
//   serviceTime: {
//     type: String, // You can use ISO time format if you want more precise time representation
//     required: true,
//   },
//   status: {
//     type: String,
//     enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
//     default: 'Pending',
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
//   updatedAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// module.exports = mongoose.model('Booking', bookingSchema);

// const mongoose = require('mongoose');

// const bookingSchema = new mongoose.Schema({
//   fullName: {
//     type: String,
//     required: [true, 'Full name is required'],
//   },
//   email: {
//     type: String,
//     required: [true, 'Email is required'],
//     match: [/.+\@.+\..+/, 'Please enter a valid email address'],
//   },
//   phoneNumber: {
//     type: String,
//     required: [true, 'Phone number is required'],
//     match: [/^\d{10}$/, 'Phone number must be 10 digits long'],
//   },
//   serviceDate: {
//     type: Date,
//     required: [true, 'Service date is required'],
//   },
//   serviceTime: {
//     type: String,
//     required: [true, 'Service time is required'],
//   },
//   status: {
//     type: String,
//     enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
//     default: 'Pending',
//   },
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: [true, 'User ID is required'],
//   },
  // amount: { 
  //   type: Number, 
  //   required: true
  //  }, // Add the amount field
//   // Add any other fields as necessary
// }, { timestamps: true });

// module.exports = mongoose.model('Booking', bookingSchema);

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [/.+\@.+\..+/, 'Please enter a valid email address'],
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^\d{10}$/, 'Phone number must be 10 digits long'],
  },
  serviceDate: {
    type: Date,
    required: [true, 'Service date is required'],
  },
  serviceTime: {
    type: String,
    required: [true, 'Service time is required'],
  },
  status: {
    type: String,
    // enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    enum: ['Pending', 'Confirmed', 'Cancelled', 'Paid'], 
    default: 'Pending',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: [true, 'Package is required'],
  },
  serviceProviderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'serviceprovider', // Make sure this matches the name in your database
    required: [true, 'Service provider is required'],
  },
  amount: { 
    type: Number, 
    required: true
  },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
