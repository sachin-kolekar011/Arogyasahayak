// // Backend/middleware/authMiddleware.js
// const jwt = require('jsonwebtoken');
// const userModel = require('../models/userModel'); // Now imports our custom userModel

// const JWT_SECRET = process.env.JWT_SECRET;

// // Middleware to protect routes (check if user is authenticated)
// const protect = async (req, res, next) => {
//   let token;

//   // Check for token in headers (Bearer token)
//   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//     try {
//       // Get token from header
//       token = req.headers.authorization.split(' ')[1];

//       // Verify token
//       const decoded = jwt.verify(token, JWT_SECRET);

//       // Find user by ID from the token payload using our userModel
//       const user = await userModel.findById(decoded.id);

//       if (!user) {
//           return res.status(401).json({ message: 'Not authorized, user not found.' });
//       }

//       // Attach user object to the request
//       req.user = user; // userModel.findById already returns a plain object
//       next();
//     } catch (error) {
//       console.error('Token verification failed:', error);
//       res.status(401).json({ message: 'Not authorized, token failed.' });
//     }
//   }

//   if (!token) {
//     res.status(401).json({ message: 'Not authorized, no token.' });
//   }
// };

// // Middleware to authorize users based on roles
// const authorize = (roles = []) => {
//   if (typeof roles === 'string') {
//     roles = [roles]; // Ensure it's an array
//   }

//   return (req, res, next) => {
//     // If roles array is empty, any authenticated user is allowed
//     if (roles.length === 0) {
//       return next();
//     }

//     // Check if user role is included in the authorized roles
//     if (req.user && roles.includes(req.user.role)) {
//       next();
//     } else {
//       res.status(403).json({ message: 'Not authorized to access this route.' });
//     }
//   };
// };

// module.exports = { protect, authorize };





const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided, authorization denied'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database
    const [users] = await pool.execute(
      'SELECT user_id, user_type, full_name, mobile_number, email FROM users WHERE user_id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Token is not valid'
      });
    }

    req.user = users[0];
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({
      success: false,
      message: 'Token is not valid'
    });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user.user_type !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
  next();
};

const doctorMiddleware = (req, res, next) => {
  if (req.user.user_type !== 'doctor') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Doctor privileges required.'
    });
  }
  next();
};

module.exports = {
  authMiddleware,
  adminMiddleware,
  doctorMiddleware
};



