const toMonthKey = (dateValue) => {
  const date = new Date(dateValue);
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
};

const buildCategoryBreakdown = (expenses) => {
  const totals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + Number(expense.amount || 0);
    return acc;
  }, {});

  const grandTotal = Object.values(totals).reduce((sum, value) => sum + value, 0);

  return Object.entries(totals).map(([category, total]) => ({
    category,
    total,
    percentage: grandTotal ? Number(((total / grandTotal) * 100).toFixed(2)) : 0
  }));
};

const buildMonthlyTrend = (expenses) => {
  const grouped = expenses.reduce((acc, expense) => {
    const month = toMonthKey(expense.date);
    acc[month] = (acc[month] || 0) + Number(expense.amount || 0);
    return acc;
  }, {});

  return Object.entries(grouped)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([month, total]) => ({ month, total: Number(total.toFixed(2)) }));
};

const buildSavingsPrediction = (monthlyTrend, monthlyIncome = 3000) => {
  if (!monthlyTrend.length) {
    return { projectedMonthlySavings: monthlyIncome, confidence: 'low' };
  }

  const averageSpending =
    monthlyTrend.reduce((sum, item) => sum + item.total, 0) / monthlyTrend.length;

  return {
    projectedMonthlySavings: Number((monthlyIncome - averageSpending).toFixed(2)),
    confidence: monthlyTrend.length >= 3 ? 'high' : 'medium'
  };
};

const buildRiskAlert = (monthlyTrend) => {
  if (monthlyTrend.length < 2) {
    return 'Not enough data yet to detect overspending trends.';
  }

  const latest = monthlyTrend[monthlyTrend.length - 1].total;
  const previous = monthlyTrend[monthlyTrend.length - 2].total;

  if (latest > previous * 1.15) {
    return 'Overspending detected: your latest month is up by more than 15%.';
  }

  return 'Spending looks stable. Keep the momentum going.';
};

const buildAnalyticsSummary = (expenses) => {
  const categoryBreakdown = buildCategoryBreakdown(expenses);
  const monthlyTrend = buildMonthlyTrend(expenses);
  const savingsPrediction = buildSavingsPrediction(monthlyTrend);
  const riskAlert = buildRiskAlert(monthlyTrend);

  return { categoryBreakdown, monthlyTrend, savingsPrediction, riskAlert };
};

module.exports = {
  buildAnalyticsSummary
};
