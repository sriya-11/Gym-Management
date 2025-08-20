const mongoose = require('mongoose');

const GymSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  contact: { type: String, required: true },
  price: { type: Number, required: true },
  url1: { type: String, required: true },
  url2: { type: String, required: true },
  url3: { type: String, required: true },
});

const Gym = mongoose.model('Gym', GymSchema);
module.exports = Gym;
