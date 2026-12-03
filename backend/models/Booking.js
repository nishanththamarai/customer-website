const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  date: { type: Date, required: true },
  purpose: { type: String, trim: true, maxlength: 500 },
  details: { type: String, trim: true, maxlength: 2000 },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'], default: 'Pending', index: true }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
