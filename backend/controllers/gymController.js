const Gym = require('../models/gymModel');

// Create a new gym
const createGym = async (req, res) => {
  try {
    const { name, location, contact,price, url1, url2, url3 } = req.body;
    const newGym = new Gym({ name, location, contact,price, url1, url2, url3 });
    await newGym.save();
    res.status(201).json(newGym);
  } catch (err) {
    res.status(500).json({ message: 'Error creating gym', error: err.message });
  }
};

// Get all gyms
const getAllGyms = async (req, res) => {
  try {
    const gyms = await Gym.find();
    res.status(200).json(gyms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get a gym by ID
const getGymById = async (req, res) => {
  try {
    const gym = await Gym.findById(req.params.id);
    if (!gym) return res.status(404).json({ message: 'Gym not found' });
    res.status(200).json(gym);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update a gym
const updateGym = async (req, res) => {
  try {
    const updatedGym = await Gym.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedGym) return res.status(404).json({ message: 'Gym not found' });
    res.status(200).json(updatedGym);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete a gym
const deleteGym = async (req, res) => {
  try {
    const deletedGym = await Gym.findByIdAndDelete(req.params.id);
    if (!deletedGym) return res.status(404).json({ message: 'Gym not found' });
    res.status(200).json({ message: 'Gym deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  createGym,
  getAllGyms,
  getGymById,
  updateGym,
  deleteGym,
};
