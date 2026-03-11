const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.header('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        message: 'No token provided. Authorization denied.' 
      });
    }

    // Extract token
    const token = authHeader.substring(7);

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from database
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return res.status(401).json({ 
          message: 'Token is not valid. User not found.' 
        });
      }

      // Attach user to request object
      req.user = user;
      next();
      
    } catch (jwtError) {
      return res.status(401).json({ 
        message: 'Token is not valid.' 
      });
    }
    
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(500).json({ 
      message: 'Server error in authentication' 
    });
  }
};

module.exports = authMiddleware;