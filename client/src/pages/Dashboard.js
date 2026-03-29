import React, { useEffect, useMemo, useState } from 'react';
import { Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { api } from '../services/api';

const COLORS = ['#34d399', '#60a5fa', '#f472b6', '#facc15', '#f97316', '#a78bfa'];

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    api
      .get('/expenses')
      .then((response) => setExpenses(response.data))
      .catch(() => setExpenses([]));
  }, []);

  const categoryData = useMemo(() => {
    const grouped = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + Number(expense.amount || 0);
      return acc;
    }, {});

    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const monthlyData = useMemo(() => {
    const grouped = expenses.reduce((acc, expense) => {
      const date = new Date(expense.date || Date.now());
      const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
      acc[key] = (acc[key] || 0) + Number(expense.amount || 0);
      return acc;
    }, {});

    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, total]) => ({ month, total: Number(total.toFixed(2)) }));
  }, [expenses]);

  const totalSpend = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  return (
    <section className="dashboard-grid">
      <article className="card">
        <h2>Total Spend</h2>
        <p className="metric">${totalSpend.toFixed(2)}</p>
        <p className="muted-text">Track and optimize spending with AI suggestions.</p>
      </article>

      <article className="card">
        <h2>Category Breakdown</h2>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90}>
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="card card-wide">
        <h2>Monthly Spending Trend</h2>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" stroke="#60a5fa" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
};

export default Dashboard;
