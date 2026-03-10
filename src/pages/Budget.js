import React, { useState } from 'react';
import Share from '../components/Share';
import './Budget.css';

const Budget = () => {
  const [budgetData, setBudgetData] = useState({
    totalBudget: 0,
    transportation: 0,
    accommodation: 0,
    meals: 0,
    activities: 0,
    miscellaneous: 0,
    expenses: []
  });
  const [expenseForm, setExpenseForm] = useState({
    category: 'transportation',
    description: '',
    amount: ''
  });
  const loadBudget = () => {
    const saved = localStorage.getItem('voyara_budget_simple');
    if (saved) {
      const parsed = JSON.parse(saved);
      setBudgetData({
        totalBudget: parsed?.totalBudget || 0,
        transportation: parsed?.transportation || 0,
        accommodation: parsed?.accommodation || 0,
        meals: parsed?.meals || 0,
        activities: parsed?.activities || 0,
        miscellaneous: parsed?.miscellaneous || 0,
        expenses: parsed?.expenses || [],
        itineraryCost: parsed?.itineraryCost || 0
      });
      alert('Budget data loaded successfully!');
    } else {
      alert('No saved budget data found.');
    }
  };
  const saveBudget = () => {
    localStorage.setItem('voyara_budget_simple', JSON.stringify(budgetData));
    alert('Budget data saved successfully!');
  };
  const handleBudgetChange = (e) => {
    const { name, value } = e.target;
    setBudgetData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleExpenseChange = (e) => {
    const { name, value } = e.target;
    setExpenseForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addExpense = (e) => {
    e.preventDefault();
    if (!expenseForm.description || !expenseForm.amount) {
      alert('Please fill in all fields');
      return;
    }

    const newExpense = {
      id: Date.now(),
      category: expenseForm.category,
      description: expenseForm.description,
      amount: parseFloat(expenseForm.amount),
      date: new Date().toLocaleDateString()
    };

    setBudgetData(prev => ({
      ...prev,
      expenses: [...prev.expenses, newExpense]
    }));
    setExpenseForm({
      category: 'transportation',
      description: '',
      amount: ''
    });
  };
  const deleteExpense = (id) => {
    setBudgetData(prev => ({
      ...prev,
      expenses: prev.expenses.filter(expense => expense.id !== id)
    }));
  };

  const getTotalSpent = () => {
    let total = 0;
    for (let i = 0; i < budgetData.expenses.length; i++) {
      total += budgetData.expenses[i].amount;
    }
    // Include itinerary activity costs from itinerary page
    total += budgetData.itineraryCost || 0;
    return total;
  };
  const getCategorySpent = (category) => {
    let total = 0;
    for (let i = 0; i < budgetData.expenses.length; i++) {
      if (budgetData.expenses[i].category === category) {
        total += budgetData.expenses[i].amount;
      }
    }
    return total;
  };
  const getRemainingBudget = () => {
    return budgetData.totalBudget - getTotalSpent();
  };
  const getBudgetPercentage = () => {
    if (budgetData.totalBudget === 0) return 0;
    return ((getTotalSpent() / budgetData.totalBudget) * 100).toFixed(1);
  };
  const isOverspending = (category) => {
    return getCategorySpent(category) > budgetData[category];
  };

  return (
    <div className="budget-container">
      <div className="budget-header">
        <h1>Budget Manager</h1>
        <p>Track your travel expenses and stay within budget</p>
        <div className="budget-actions">
          <button onClick={saveBudget} className="btn-save">Save Budget</button>
          <button onClick={loadBudget} className="btn-load">Load Budget</button>
        </div>
      </div>
      <Share tripData={JSON.parse(localStorage.getItem('currentTrip'))} />
      <div className="budget-overview">
        <div className="overview-card">
          <h3>Total Budget</h3>
          <p className="amount">₹{(budgetData?.totalBudget || 0).toLocaleString()}</p>
        </div>
        <div className="overview-card">
          <h3>Itinerary Activities</h3>
          <p className="amount">₹{(budgetData?.itineraryCost || 0).toLocaleString()}</p>
        </div>
        <div className="overview-card">
          <h3>Total Spent</h3>
          <p className="amount spent">₹{getTotalSpent().toLocaleString()}</p>
        </div>
        <div className={`overview-card ${getRemainingBudget() < 0 ? 'overspend' : ''}`}>
          <h3>Remaining</h3>
          <p className="amount">₹{getRemainingBudget().toLocaleString()}</p>
        </div>
        <div className="overview-card">
          <h3>Budget Used</h3>
          <p className="percentage">{getBudgetPercentage()}%</p>
        </div>
      </div>
      <div className="budget-section">
        <h2>Set Your Budget</h2>
        <div className="budget-form">
          <div className="form-group">
            <label>Total Budget (₹)</label>
            <input
              type="number"
              name="totalBudget"
              value={budgetData.totalBudget}
              onChange={handleBudgetChange}
              placeholder="Enter total budget"
            />
          </div>

          <div className="categories-grid">
            <div className="form-group">
              <label>Transportation (₹)</label>
              <input
                type="number"
                name="transportation"
                value={budgetData.transportation}
                onChange={handleBudgetChange}
                placeholder="0"
              />
            </div>
            <div className="form-group">
              <label>Accommodation (₹)</label>
              <input
                type="number"
                name="accommodation"
                value={budgetData.accommodation}
                onChange={handleBudgetChange}
                placeholder="0"
              />
            </div>
            <div className="form-group">
              <label>Meals (₹)</label>
              <input
                type="number"
                name="meals"
                value={budgetData.meals}
                onChange={handleBudgetChange}
                placeholder="0"
              />
            </div>
            <div className="form-group">
              <label>Activities (₹)</label>
              <input
                type="number"
                name="activities"
                value={budgetData.activities}
                onChange={handleBudgetChange}
                placeholder="0"
              />
            </div>
            <div className="form-group">
              <label>Miscellaneous (₹)</label>
              <input
                type="number"
                name="miscellaneous"
                value={budgetData.miscellaneous}
                onChange={handleBudgetChange}
                placeholder="0"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="budget-section">
        <h2>Add Expense</h2>
        <form onSubmit={addExpense} className="expense-form">
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={expenseForm.category} onChange={handleExpenseChange}>
                <option value="transportation">Transportation</option>
                <option value="accommodation">Accommodation</option>
                <option value="meals">Meals</option>
                <option value="activities">Activities</option>
                <option value="miscellaneous">Miscellaneous</option>
              </select>
            </div>
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                name="description"
                value={expenseForm.description}
                onChange={handleExpenseChange}
                placeholder="Flight to Bali"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                name="amount"
                value={expenseForm.amount}
                onChange={handleExpenseChange}
                placeholder="0"
                step="0.01"
                required
              />
            </div>
            <button type="submit" className="btn-add-expense">Add Expense</button>
          </div>
        </form>
      </div>
      <div className="budget-section">
        <h2>Category Breakdown</h2>
        <div className="categories-breakdown">
          <div className={`category-card ${isOverspending('transportation') ? 'overspend' : ''}`}>
            <div className="category-header">
              <h3>Transportation</h3>
              <span className="category-amount">
                ₹{getCategorySpent('transportation').toLocaleString()} / ₹{budgetData.transportation.toLocaleString()}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: budgetData.transportation > 0 ?
                    `${Math.min((getCategorySpent('transportation') / budgetData.transportation) * 100, 100)}%` : '0%'
                }}
              ></div>
            </div>
            <p className="progress-text">
              {budgetData.transportation > 0 ?
                ((getCategorySpent('transportation') / budgetData.transportation) * 100).toFixed(1) : 0}% used
              {isOverspending('transportation') && <span className="overspend-warning"> (Over budget!)</span>}
            </p>
          </div>

          <div className={`category-card ${isOverspending('accommodation') ? 'overspend' : ''}`}>
            <div className="category-header">
              <h3>Accommodation</h3>
              <span className="category-amount">
                ₹{getCategorySpent('accommodation').toLocaleString()} / ₹{budgetData.accommodation.toLocaleString()}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: budgetData.accommodation > 0 ?
                    `${Math.min((getCategorySpent('accommodation') / budgetData.accommodation) * 100, 100)}%` : '0%'
                }}
              ></div>
            </div>
            <p className="progress-text">
              {budgetData.accommodation > 0 ?
                ((getCategorySpent('accommodation') / budgetData.accommodation) * 100).toFixed(1) : 0}% used
              {isOverspending('accommodation') && <span className="overspend-warning"> (Over budget!)</span>}
            </p>
          </div>

          <div className={`category-card ${isOverspending('meals') ? 'overspend' : ''}`}>
            <div className="category-header">
              <h3>Meals</h3>
              <span className="category-amount">
                ₹{getCategorySpent('meals').toLocaleString()} / ₹{budgetData.meals.toLocaleString()}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: budgetData.meals > 0 ?
                    `${Math.min((getCategorySpent('meals') / budgetData.meals) * 100, 100)}%` : '0%'
                }}
              ></div>
            </div>
            <p className="progress-text">
              {budgetData.meals > 0 ?
                ((getCategorySpent('meals') / budgetData.meals) * 100).toFixed(1) : 0}% used
              {isOverspending('meals') && <span className="overspend-warning"> (Over budget!)</span>}
            </p>
          </div>

          <div className={`category-card ${isOverspending('activities') ? 'overspend' : ''}`}>
            <div className="category-header">
              <h3>Activities</h3>
              <span className="category-amount">
                ₹{getCategorySpent('activities').toLocaleString()} / ₹{budgetData.activities.toLocaleString()}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: budgetData.activities > 0 ?
                    `${Math.min((getCategorySpent('activities') / budgetData.activities) * 100, 100)}%` : '0%'
                }}
              ></div>
            </div>
            <p className="progress-text">
              {budgetData.activities > 0 ?
                ((getCategorySpent('activities') / budgetData.activities) * 100).toFixed(1) : 0}% used
              {isOverspending('activities') && <span className="overspend-warning"> (Over budget!)</span>}
            </p>
          </div>

          <div className={`category-card ${isOverspending('miscellaneous') ? 'overspend' : ''}`}>
            <div className="category-header">
              <h3>Miscellaneous</h3>
              <span className="category-amount">
                ₹{getCategorySpent('miscellaneous').toLocaleString()} / ₹{budgetData.miscellaneous.toLocaleString()}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: budgetData.miscellaneous > 0 ?
                    `${Math.min((getCategorySpent('miscellaneous') / budgetData.miscellaneous) * 100, 100)}%` : '0%'
                }}
              ></div>
            </div>
            <p className="progress-text">
              {budgetData.miscellaneous > 0 ?
                ((getCategorySpent('miscellaneous') / budgetData.miscellaneous) * 100).toFixed(1) : 0}% used
              {isOverspending('miscellaneous') && <span className="overspend-warning"> (Over budget!)</span>}
            </p>
          </div>
        </div>
      </div>
      <div className="budget-section">
        <h2>Recent Expenses</h2>
        <div className="expenses-list">
          {budgetData.expenses.length === 0 ? (
            <p className="no-expenses">No expenses added yet. Start tracking your spending!</p>
          ) : (
            budgetData.expenses.map(expense => (
              <div key={expense.id} className="expense-item">
                <div className="expense-info">
                  <span className="expense-description">{expense.description}</span>
                  <span className="expense-date">{expense.date}</span>
                </div>
                <div className="expense-actions">
                  <span className="expense-amount">₹{expense.amount.toLocaleString()}</span>
                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="btn-delete"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Budget;