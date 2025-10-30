const { validationResult } = require('express-validator');
const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ userId: req.user._id });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.addCategory = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { categoryName, allocatedAmount, description } = req.body;

    const category = new Category({
      categoryName,
      allocatedAmount,
      description,
      userId: req.user._id
    });

    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateSpentAmount = async (req, res) => {
  try {
    const { spentAmount } = req.body;
    
    const category = await Category.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { spentAmount },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSummary = async (req, res) => {
  try {
    const categories = await Category.find({ userId: req.user._id });
    
    const summary = categories.map(category => ({
      categoryName: category.categoryName,
      allocatedAmount: category.allocatedAmount,
      spentAmount: category.spentAmount,
      remainingAmount: category.remainingAmount
    }));

    const totals = {
      totalAllocated: categories.reduce((sum, cat) => sum + cat.allocatedAmount, 0),
      totalSpent: categories.reduce((sum, cat) => sum + cat.spentAmount, 0),
      totalRemaining: categories.reduce((sum, cat) => sum + cat.remainingAmount, 0)
    };

    res.json({ summary, totals });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};