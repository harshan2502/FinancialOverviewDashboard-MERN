const { validationResult } = require('express-validator');
const Expense = require('../models/Expense');
const Category = require('../models/Category');

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id })
      .populate('categoryId', 'categoryName')
      .sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.addExpense = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, amount, categoryId, description, date } = req.body;

    const expense = new Expense({
      title,
      amount,
      categoryId,
      userId: req.user._id,
      description,
      date: date || new Date()
    });

    await expense.save();
    
    // Update category spent amount
    await updateCategorySpentAmount(categoryId);
    
    const populatedExpense = await Expense.findById(expense._id)
      .populate('categoryId', 'categoryName');
    
    res.status(201).json(populatedExpense);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // Update category spent amount
    await updateCategorySpentAmount(expense.categoryId);

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getExpenseSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id })
      .populate('categoryId', 'categoryName');

    const summary = {};
    let totalExpenses = 0;

    expenses.forEach(expense => {
      const categoryName = expense.categoryId.categoryName;
      if (!summary[categoryName]) {
        summary[categoryName] = {
          categoryName,
          totalAmount: 0,
          expenseCount: 0
        };
      }
      summary[categoryName].totalAmount += expense.amount;
      summary[categoryName].expenseCount += 1;
      totalExpenses += expense.amount;
    });

    res.json({
      categorySummary: Object.values(summary),
      totalExpenses,
      expenseCount: expenses.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateCategorySpentAmount = async (categoryId) => {
  try {
    const expenses = await Expense.find({ categoryId });
    const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    await Category.findByIdAndUpdate(categoryId, { spentAmount: totalSpent });
  } catch (error) {
    console.error('Error updating category spent amount:', error);
  }
};