const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const authMiddleware = require('../middlewares/authMiddleware');


router.get('/me', authMiddleware, memberController.getMemberProfile);
router.get('/', memberController.getAllMembers);
router.get('/:id', memberController.getMemberById);
router.post('/', memberController.addMember);
router.put('/:id', memberController.updateMember);
router.delete('/:id', memberController.deleteMember);
router.post('/login', memberController.memberLogin);
router.post('/register', memberController.registerMember);

module.exports = router;
