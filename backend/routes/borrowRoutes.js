const express = require('express');
const router = express.Router();
const { borrowBook, getUserBorrows } = require('../controllers/borrowController');
const { protect } = require('../middleware/authMiddleware');

// Only logged-in students can borrow
router.post('/request', protect, borrowBook);
router.get('/my-books', protect, getUserBorrows);

module.exports = router;