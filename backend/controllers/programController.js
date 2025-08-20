const Program = require('../models/programModel');

// Create a new program
const createProgram = async (req, res) => {
  try {
    const program = new Program(req.body);
    await program.save();
    res.status(201).json(program);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all programs
const getAllPrograms = async (req, res) => {
  try {
    const programs = await Program.find();
    res.status(200).json(programs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single program by ID
const getProgramById = async (req, res) => {
  try {
    const program = await Program.findById(req.params.id);
    if (!program) {
      return res.status(404).json({ message: 'Program not found' });
    }
    res.status(200).json(program);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a program
const updateProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!program) {
      return res.status(404).json({ message: 'Program not found' });
    }
    res.status(200).json(program);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a program
const deleteProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndDelete(req.params.id);
    if (!program) {
      return res.status(404).json({ message: 'Program not found' });
    }
    res.status(200).json({ message: 'Program deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  
};
// const getProgramsByGym = async (req, res) => {
//   try {
//     const { gymId } = req.params;
//     const programs = await Program.find({ gym: gymId });
//     res.status(200).json(programs);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


const getProgramsByGym = async (req, res) => {
  try {
    const { gymId } = req.params;
    const programs = await Program.find({ gym: gymId }); // assuming 'gym' is the field
    res.json(programs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch programs for this gym.' });
  }
};


module.exports = {
  createProgram,
  getAllPrograms,
  getProgramById,
  updateProgram,
  deleteProgram,
  getProgramsByGym
};
