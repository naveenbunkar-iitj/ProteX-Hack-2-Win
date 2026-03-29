const mongoose = require('mongoose');
const Expense = require('../models/Expense');

const inMemoryExpenses = [];

const usingMongo = () => mongoose.connection.readyState === 1;

const createExpense = async (payload) => {
  if (usingMongo()) {
    return Expense.create(payload);
  }

  const expense = { ...payload, date: payload.date || new Date() };
  inMemoryExpenses.push(expense);
  return expense;
};

const getExpenses = async () => {
  if (usingMongo()) {
    return Expense.find().sort({ date: 1 }).lean();
  }

  return inMemoryExpenses;
};

module.exports = { createExpense, getExpenses };
