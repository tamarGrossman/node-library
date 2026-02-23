const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

router.post('/signup', userController.signUp);
router.post('/signin', userController.signIn);
router.get('/', userController.getAllUsers);

module.exports = router;