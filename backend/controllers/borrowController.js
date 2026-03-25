const Borrow = require('../models/Borrow');
const Book = require('../models/Book');

exports.borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    
    // 1. Check if book exists AND is available
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    
    if (!book.isAvailable) {
      return res.status(400).json({ message: "This book is already borrowed by someone else." });
    }

    // 2. Set due date (14 days from now)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    // 3. Create record and UPDATE book availability
    const newBorrow = new Borrow({
      student: req.user.id,
      book: bookId,
      dueDate
    });

    await newBorrow.save();

    // Mark book as unavailable in the Books collection
    book.isAvailable = false;
    await book.save();

    res.status(201).json({ message: "Book borrowed successfully!", dueDate });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

exports.getUserBorrows = async (req, res) => {
  try {
    // We use .populate('book') to get the title/author instead of just the ID
    const borrows = await Borrow.find({ student: req.user.id }).populate('book');
    
    const borrowsWithFines = borrows.map(record => {
      let fine = 0;
      const today = new Date();
      // Only calculate fine if not returned and date has passed
      if (!record.returned && today > new Date(record.dueDate)) {
        const diffTime = Math.abs(today - new Date(record.dueDate));
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        fine = diffDays * 1; // $1 per day
      }
      return { ...record._doc, currentFine: fine };
    });

    res.json(borrowsWithFines);
  } catch (err) {
    res.status(500).json({ message: "Error fetching borrowed books" });
  }
};