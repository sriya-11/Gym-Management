const express = require('express');
const router = express.Router();
const {
  createProgram,
  getAllPrograms,
  getProgramById,
  updateProgram,
  deleteProgram,
  getProgramsByGym
} = require('../controllers/programController');

// All routes for gym programs
router.get('/gyms/:gymId', getProgramsByGym);
router.post('/', createProgram);
router.get('/', getAllPrograms);
router.get('/:id', getProgramById);
router.put('/:id', updateProgram);
router.delete('/:id', deleteProgram);

module.exports = router;
