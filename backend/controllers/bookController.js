const Book = require('../models/Book');

// 1. Add a New Book (Admin Only)
exports.addBook = async (req, res) => {
  try {
    const { title, author, category } = req.body;
    const newBook = new Book({ title, author, category });
    await newBook.save();
    res.status(201).json({ message: "Book added to inventory", book: newBook });
  } catch (err) {
    res.status(500).json({ message: "Error adding book", error: err.message });
  }
};

// 2. Get All Books (Public/Student)
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Error fetching books" });
  }
};