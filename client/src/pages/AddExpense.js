import React, { useState } from 'react';
import { api } from '../services/api';

const AddExpense = () => {
  const [form, setForm] = useState({ title: '', amount: '', category: '' });
  const [message, setMessage] = useState('');

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    try {
      await api.post('/expenses', form);
      setMessage('Expense saved successfully ✅');
      setForm({ title: '', amount: '', category: '' });
    } catch (_error) {
      setMessage('Could not save expense. Check API URL / backend status.');
    }
  };

  return (
    <section className="card">
      <h2>Add Expense</h2>
      <form onSubmit={onSubmit} className="form-grid">
        <input
          required
          name="title"
          placeholder="Expense title"
          value={form.title}
          onChange={onChange}
        />
        <input
          required
          type="number"
          min="0"
          step="0.01"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={onChange}
        />
        <input
          required
          name="category"
          placeholder="Category (Food, Transport...)"
          value={form.category}
          onChange={onChange}
        />
        <button type="submit">Save</button>
      </form>
      {message && <p className="muted-text">{message}</p>}
    </section>
  );
};

export default AddExpense;
