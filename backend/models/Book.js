const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  status: { type: String, default: 'Available' }, // [cite: 10]
  dueDate: { type: Date }, // [cite: 10]
  borrowedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // [cite: 11]
});

module.exports = mongoose.model('Book', BookSchema);