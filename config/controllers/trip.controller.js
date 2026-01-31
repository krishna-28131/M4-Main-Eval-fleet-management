const Trip = require('../models/trip.model');

exports.getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find().populate('vehicle driver');
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTrip = async (req, res) => {
  try {
    const trip = new Trip(req.body);
    await trip.save();
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
