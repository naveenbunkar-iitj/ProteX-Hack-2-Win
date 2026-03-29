import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import { motion } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Insights from './pages/Insights';

const App = () => {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <h1>AI Wealth Coach</h1>
        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/add-expense">Add Expense</NavLink>
          <NavLink to="/insights">Insights</NavLink>
        </nav>
      </header>

      <motion.main
        className="page-container"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </motion.main>
    </div>
  );
};

export default App;
