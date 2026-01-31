const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  plateNumber: { type: String, required: true, unique: true },
  model: { type: String, required: true },
  capacity: { type: Number, required: true },
  status: { type: String, enum: ['available', 'in-use', 'maintenance'], default: 'available' },
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
