const express = require('express');
const router = express.Router();
const {
  createGym,
  getAllGyms,
  getGymById,
  updateGym,
  deleteGym,
} = require('../controllers/gymController');

router.post('/', createGym);
router.get('/', getAllGyms);
router.get('/:id', getGymById);
router.put('/:id', updateGym);
router.delete('/:id', deleteGym);

module.exports = router;
