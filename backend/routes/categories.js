const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const {
  getCategories,
  addCategory,
  deleteCategory,
  updateSpentAmount,
  getSummary
} = require('../controllers/categoryController');

const router = express.Router();

router.get('/', auth, getCategories);

router.post('/', auth, [
  body('categoryName').notEmpty().withMessage('Category name is required'),
  body('allocatedAmount').isNumeric().withMessage('Allocated amount must be a number')
    .isFloat({ min: 0 }).withMessage('Allocated amount must be greater than or equal to 0')
], addCategory);

router.delete('/:id', auth, deleteCategory);

router.put('/:id/spent', auth, [
  body('spentAmount').isNumeric().withMessage('Spent amount must be a number')
    .isFloat({ min: 0 }).withMessage('Spent amount must be greater than or equal to 0')
], updateSpentAmount);

router.get('/summary', auth, getSummary);

module.exports = router;