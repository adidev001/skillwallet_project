const { validationResult } = require('express-validator');
const Stock = require('../models/Stock');

// @desc    Get all stocks with filtering
// @route   GET /api/stocks
// @access  Public
const getStocks = async (req, res) => {
  try {
    const { search, sector, page = 1, limit = 50 } = req.query;
    
    // Build filter object
    let filter = {};
    
    // Search by name or symbol
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { symbol: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by sector
    if (sector) {
      filter.sector = { $regex: sector, $options: 'i' };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Get stocks with filters and pagination
    const stocks = await Stock.find(filter)
      .sort({ name: 1 }) // Sort alphabetically by name
      .skip(skip)
      .limit(parseInt(limit));
    
    // Get total count for pagination
    const total = await Stock.countDocuments(filter);
    
    res.json({
      success: true,
      count: stocks.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: stocks
    });

  } catch (error) {
    console.error('Get stocks error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching stocks'
    });
  }
};

// @desc    Get single stock by ID
// @route   GET /api/stocks/:id
// @access  Public
const getStock = async (req, res) => {
  try {
    const stock = await Stock.findById(req.params.id);
    
    if (!stock) {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }

    res.json({
      success: true,
      data: stock
    });

  } catch (error) {
    console.error('Get stock error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }
    
    res.status(500).json({
      message: 'Server error while fetching stock'
    });
  }
};

// @desc    Get unique sectors
// @route   GET /api/stocks/sectors
// @access  Public
const getSectors = async (req, res) => {
  try {
    const sectors = await Stock.aggregate([
      {
        $group: {
          _id: '$sector',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          sector: '$_id',
          count: 1
        }
      },
      {
        $sort: { sector: 1 }
      }
    ]);

    res.json({
      success: true,
      data: sectors
    });

  } catch (error) {
    console.error('Get sectors error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching sectors'
    });
  }
};

// @desc    Create new stock (Admin only)
// @route   POST /api/stocks
// @access  Private/Admin
const createStock = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const stock = await Stock.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Stock created successfully',
      data: stock
    });

  } catch (error) {
    console.error('Create stock error:', error.message);
    
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Stock with this symbol already exists'
      });
    }
    
    res.status(500).json({
      message: 'Server error while creating stock'
    });
  }
};

// @desc    Update stock (Admin only)
// @route   PUT /api/stocks/:id
// @access  Private/Admin
const updateStock = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const stock = await Stock.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!stock) {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }

    res.json({
      success: true,
      message: 'Stock updated successfully',
      data: stock
    });

  } catch (error) {
    console.error('Update stock error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Stock with this symbol already exists'
      });
    }
    
    res.status(500).json({
      message: 'Server error while updating stock'
    });
  }
};

// @desc    Delete stock (Admin only)
// @route   DELETE /api/stocks/:id
// @access  Private/Admin
const deleteStock = async (req, res) => {
  try {
    const stock = await Stock.findByIdAndDelete(req.params.id);

    if (!stock) {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }

    res.json({
      success: true,
      message: 'Stock deleted successfully'
    });

  } catch (error) {
    console.error('Delete stock error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }
    
    res.status(500).json({
      message: 'Server error while deleting stock'
    });
  }
};

module.exports = {
  getStocks,
  getStock,
  getSectors,
  createStock,
  updateStock,
  deleteStock
};