const Trainer = require('../models/trainerModel');

async function getAllTrainers(req, res) {
  try {
    const trainers = await Trainer.find();
    res.send(trainers);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
}

async function getTrainerById(req, res) {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).send({ message: "Trainer not found" });
    res.send(trainer);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
}

async function addTrainer(req, res) {
  try {
    const trainer = await Trainer.create(req.body);
    res.status(201).send(trainer);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
}

async function updateTrainer(req, res) {
  try {
    const updated = await Trainer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).send({ message: "Trainer not found" });
    res.send(updated);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
}

async function deleteTrainer(req, res) {
  try {
    const deleted = await Trainer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ message: "Trainer not found" });
    res.send(deleted);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
}

module.exports = { getAllTrainers, getTrainerById, addTrainer, updateTrainer, deleteTrainer };
