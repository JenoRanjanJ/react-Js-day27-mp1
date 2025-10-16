import React, { useState } from 'react';
import { ExpenseProvider, useExpenses } from '../context/ExpenseContext';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';

const ExpenseTrackerContent = () => {
  const { getTotalExpenses } = useExpenses();
  const [editingExpense, setEditingExpense] = useState(null);

  return (
    <div className="app">
      <div className="container">
        <h1>Expense Tracker</h1>
        <div className="total-expenses">
          Total Expenses: ${getTotalExpenses().toFixed(2)}
        </div>
        <ExpenseForm
          editingExpense={editingExpense}
          setEditingExpense={setEditingExpense}
        />
        <ExpenseList setEditingExpense={setEditingExpense} />
      </div>
    </div>
  );
};

const ExpenseTracker = () => {
  return (
    <ExpenseProvider>
      <ExpenseTrackerContent />
    </ExpenseProvider>
  );
};

export default ExpenseTracker;
