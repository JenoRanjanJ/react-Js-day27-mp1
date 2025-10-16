import React from 'react';
import { useExpenses } from '../context/ExpenseContext';
import ExpenseItem from './ExpenseItem';
import './ExpenseList.css';

const ExpenseList = ({ setEditingExpense }) => {
  const { expenses } = useExpenses();

  return (
    <div className="expense-list">
      <h2>Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses yet. Add your first expense above!</p>
      ) : (
        expenses.map(expense => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            setEditingExpense={setEditingExpense}
          />
        ))
      )}
    </div>
  );
};

export default ExpenseList;
