const express = require('express');
const router = express.Router();
const { registerMember, loginMember } = require('../controllers/authController');

// Routes for member registration and login
router.post('/register', registerMember);
router.post('/login', loginMember);

module.exports = router;

