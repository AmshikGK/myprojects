// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;

// const packageSchema = new Schema({
//     title: {
//       type: String,
//       required: true,
//     },
//     service: {
//       type: String,
//       required: false, // Service is optional
//     },
//     sub_service: {
//       type: String,
//       required: true,
//     },
//     price: {
//       type: Number,
//       required: true,
//     },
//     thumbnail: {
//       type: String,
//       required: false, // Thumbnail is optional
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     amenties: {
//       type: [String], // Array of strings
//       required: true,
//     },
//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//     updatedAt: {
//       type: Date,
//       default: Date.now,
//     },
//   });
  
//   // Middleware to update the `updatedAt` field on update
//   packageSchema.pre('save', function (next) {
//     this.updatedAt = Date.now();
//     next();
//   });
  
 
  

// // Middleware to update the `updatedAt` field on update


// const Package = mongoose.model('Package', packageSchema);

// module.exports = Package;

// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;

// const packageSchema = new Schema({
//     title: {
//         type: String,
//         required: true
//     },
//     service: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'service'
//     },
//     sub_service: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'subservice',
//         required: true
//     },
//     price: {
//         type: Number,
//         required: true
//     },
//     thumbnail: {
//         type: String
//     },
//     description: {
//         type: String,
//         required: true
//     },
//     amenities: {
//         type: [String],
//         required: true
//     },
//     createdAt: {
//         type: Date,
//         default: Date.now
//     },
//     updatedAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// packageSchema.pre('save', function (next) {
//     this.updatedAt = Date.now();
//     next();
// });

// const Package = mongoose.model('Package', packageSchema);

// module.exports = Package;


// server/models/package_model.js
// const mongoose = require('mongoose');

// const packageSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   sub_service: { type: mongoose.Schema.Types.ObjectId, ref: 'SubService', required: true },
//   price: { type: Number, required: true },
//   description: { type: String, required: true },
//   amenities: [String], // Adjust as necessary
//   thumbnail: { type: String }
// });

// module.exports = mongoose.model('Package', packageSchema);

const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  sub_service: { type: mongoose.Schema.Types.ObjectId, ref: 'SubService', required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  amenities: [String], // Adjust as necessary
  thumbnail: { type: String },
  service_provider_id: { type: mongoose.Schema.Types.ObjectId, ref: 'serviceprovider', required: true } // Reference to ServiceProvider
});

module.exports = mongoose.model('Package', packageSchema);
