import React from 'react';
import { useExpenses } from '../context/ExpenseContext';
import './ExpenseItem.css';

const ExpenseItem = ({ expense, setEditingExpense }) => {
  const { deleteExpense } = useExpenses();

  const handleEdit = () => {
    setEditingExpense(expense);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      deleteExpense(expense.id);
    }
  };

  return (
    <div className="expense-item">
      <div className="expense-details">
        <h3>{expense.title}</h3>
        <p>Amount: ${parseFloat(expense.amount).toFixed(2)}</p>
        <p>Category: {expense.category}</p>
      </div>
      <div className="expense-actions">
        <button onClick={handleEdit} className="edit-btn">Edit</button>
        <button onClick={handleDelete} className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default ExpenseItem;
