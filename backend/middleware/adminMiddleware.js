const adminMiddleware = (req, res, next) => {
  try {
    // authMiddleware should have already run and attached user to req
    if (!req.user) {
      return res.status(401).json({ 
        message: 'Not authorized. Please login first.' 
      });
    }

    // Check if user role is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ 
        message: 'Admin access only. Access denied.' 
      });
    }

    // User is admin, proceed to next middleware
    next();
    
  } catch (error) {
    console.error('Admin middleware error:', error.message);
    res.status(500).json({ 
      message: 'Server error in admin authorization' 
    });
  }
};

module.exports = adminMiddleware;