const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const borrowRoutes = require('./routes/borrowRoutes');
require('dotenv').config();

const app = express();

// 1. Middleware 
// Essential for handling RESTful registration requests [cite: 4, 6]
app.use(cors());
app.use(express.json());

// 2. Database Connection
// This fulfills the requirement of "Storing data in a database" [cite: 14, 22]
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1); // Stop the server if database fails
  });

// 3. Default Route
app.get('/', (req, res) => {
  res.send("<h1>Library Management System API</h1><p>Status: Online</p>");
});

// 4. API Routes
// Mounting the "Registration service" as per requirements [cite: 12]
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/borrow', borrowRoutes);

// 5. Server Initialization
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

// 1. Import the 'protect' middleware we just wrote
const { protect } = require('./middleware/authMiddleware');

// 2. Create the "Private Room" route
// Notice how 'protect' is placed BEFORE the (req, res) function.
// This means the code will check the token BEFORE showing the message.
app.get('/api/test-private', protect, (req, res) => {
  res.json({ 
    message: "You accessed a private route!", 
    user: req.user // This shows you the ID and Role inside the token
  });
});