const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const {
  getExpenses,
  addExpense,
  deleteExpense,
  getExpenseSummary
} = require('../controllers/expenseController');

const router = express.Router();

router.get('/', auth, getExpenses);

router.post('/', auth, [
  body('title').notEmpty().withMessage('Title is required'),
  body('amount').isNumeric().withMessage('Amount must be a number')
    .isFloat({ min: 0 }).withMessage('Amount must be greater than or equal to 0'),
  body('categoryId').notEmpty().withMessage('Category is required')
], addExpense);

router.delete('/:id', auth, deleteExpense);

router.get('/summary', auth, getExpenseSummary);

module.exports = router;