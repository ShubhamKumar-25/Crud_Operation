const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getAllUsersbyId);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUserbyId);
router.delete('/:id', userController.deleteUserbyId);

module.exports = router;