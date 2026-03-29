const express = require('express');
const {
  addExpense,
  listExpenses,
  getInsights
} = require('../controllers/expenseController');

const router = express.Router();

router.get('/expenses', listExpenses);
router.post('/expenses', addExpense);
router.get('/insights', getInsights);

module.exports = router;
