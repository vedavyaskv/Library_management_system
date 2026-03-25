const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  // 1. Get token from the request header
  const token = req.header('Authorization');

  // 2. Check if no token
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    // 3. Verify token (Remove "Bearer " if present)
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    
    // 4. Add user from payload to the request object
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'Administrator') {
    next();
  } else {
    res.status(403).json({ message: "Access denied: Administrators only" });
  }
};

module.exports = { protect, adminOnly };