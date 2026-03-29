const OpenAI = require('openai');
const { createExpense, getExpenses } = require('../utils/expenseStore');
const { buildAnalyticsSummary } = require('../utils/analytics');

const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

const addExpense = async (req, res) => {
  const { title, amount, category, date } = req.body;

  if (!title || !category || Number.isNaN(Number(amount))) {
    return res.status(400).json({ message: 'title, amount, and category are required.' });
  }

  const expense = await createExpense({
    title,
    amount: Number(amount),
    category,
    date: date ? new Date(date) : undefined
  });

  return res.json({ message: 'Expense added', expense });
};

const listExpenses = async (_req, res) => {
  const expenses = await getExpenses();
  return res.json(expenses);
};

const getInsights = async (_req, res) => {
  try {
    const expenses = await getExpenses();
    const analytics = buildAnalyticsSummary(expenses);
    const summary = JSON.stringify({ expenses, analytics });

    if (!process.env.OPENAI_KEY) {
      return res.json({
        advice:
          'Add OPENAI_KEY to enable AI-generated insights. Basic analytics are still available.',
        analytics
      });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: `Analyze this expense data and provide practical Gen Z-friendly personal finance advice with actionable next steps: ${summary}`
        }
      ]
    });

    return res.json({ advice: response.choices[0].message.content, analytics });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to generate insights.',
      error: error.message
    });
  }
};

module.exports = {
  addExpense,
  listExpenses,
  getInsights
};
