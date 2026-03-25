const express = require('express');
const router = express.Router();
const { addBook, getBooks } = require('../controllers/bookController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Anyone logged in can SEE books
router.get('/', protect, getBooks);

// ONLY Admins can ADD books
router.post('/add', protect, adminOnly, addBook);

module.exports = router;