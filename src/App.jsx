import React, { useState, useEffect } from 'react';
import './App.css';

// --- Components ---

// 1. Header Component
const Header = () => (
  <header className="app-header">
    <h1>Expense Tracker</h1>
    <p>Manage your spending with live currency conversion</p>
  </header>
);

// 2. ExpenseForm Component
const ExpenseForm = ({ onAddExpense }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !amount) return;

    onAddExpense({
      id: Date.now(),
      name,
      amount: parseFloat(amount),
      category,
    });

    // Reset form
    setName('');
    setAmount('');
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Expense Name</label>
        <input
          type="text"
          placeholder="e.g. Groceries"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Amount ($)</label>
        <input
          type="number"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Marketing">Marketing</option>
          <option value="Utilities">Utilities</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <button type="submit" className="btn-primary">Add Expense</button>
    </form>
  );
};

// 3. ExpenseList Component
const ExpenseList = ({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return <div className="empty-state">No expenses logged yet.</div>;
  }

  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <li key={expense.id} className="expense-card">
          <div className="expense-info">
            <span className="expense-name">{expense.name}</span>
            <span className="expense-category">{expense.category}</span>
          </div>
          <div className="expense-actions">
            <span className="expense-amount">${expense.amount.toFixed(2)}</span>
            <button 
              className="btn-delete" 
              onClick={() => onDelete(expense.id)}
              aria-label="Delete expense"
            >
              &times;
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

// 4. SummaryPanel Component
const SummaryPanel = ({ expenses, exchangeRate, targetCurrency, setTargetCurrency, loading, error }) => {
  // Calculate Total in USD
  const totalUSD = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  
  // Calculate Total in Target Currency
  const totalConverted = totalUSD * exchangeRate;

  // Calculate Breakdown by Category
  const breakdown = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  return (
    <div className="summary-panel">
      <h2>Summary</h2>
      
      {/* Currency Converter Section */}
      <div className="currency-section">
        <label>Convert to:</label>
        <select 
          value={targetCurrency} 
          onChange={(e) => setTargetCurrency(e.target.value)}
          disabled={loading}
        >
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
          <option value="INR">INR (₹)</option>
          <option value="JPY">JPY (¥)</option>
        </select>
        <div className="total-display">
          <span className="label">Total:</span>
          <span className="value">
            {loading ? '...' : `${targetCurrency} ${totalConverted.toFixed(2)}`}
          </span>
        </div>
      </div>

      {/* Breakdown Section */}
      <div className="breakdown-section">
        <h3>By Category</h3>
        {Object.keys(breakdown).length === 0 ? (
          <p className="text-muted">No data to display.</p>
        ) : (
          <ul className="breakdown-list">
            {Object.entries(breakdown).map(([cat, amount]) => (
              <li key={cat}>
                <span>{cat}</span>
                <span>${amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && <div className="error-message">Error fetching rates: {error}</div>}
    </div>
  );
};

// --- Main App Component ---

function App() {
  const [expenses, setExpenses] = useState([]);
  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch Exchange Rates
  useEffect(() => {
    const fetchRates = async () => {
      try {
        // Using a free public API (ExchangeRate-API)
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/USD`);
        if (!response.ok) throw new Error('Failed to fetch rates');
        const data = await response.json();
        setExchangeRate(data.rates[targetCurrency]);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchRates();
  }, [targetCurrency]);

  // Update rate when currency changes
  useEffect(() => {
    setExchangeRate(exchangeRate); // This is a bit redundant in logic but ensures state sync
  }, [targetCurrency]);

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-grid">
        <section className="left-column">
          <ExpenseForm onAddExpense={addExpense} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </section>

        <aside className="right-column">
          <SummaryPanel 
            expenses={expenses} 
            exchangeRate={exchangeRate}
            targetCurrency={targetCurrency}
            setTargetCurrency={setTargetCurrency}
            loading={loading}
            error={error}
          />
        </aside>
      </main>
    </div>
  );
}

export default App;