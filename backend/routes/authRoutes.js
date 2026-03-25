const express = require('express');
const router = express.Router();
// Import the register function from your controller
const { register, login } = require('../controllers/authController');

// This defines the POST endpoint for student registration [cite: 4]
router.post('/register', register);
router.post('/login', login);

module.exports = router;