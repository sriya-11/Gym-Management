const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  phone: String,
  specialization: String,
});

const Trainer = mongoose.model('Trainer', trainerSchema);
module.exports = Trainer;
