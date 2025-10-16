import React, { useState, useEffect } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import './ExpenseForm.css';

const ExpenseForm = ({ editingExpense, setEditingExpense }) => {
  const { addExpense, updateExpense } = useExpenses();
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: ''
  });

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category
      });
    } else {
      setFormData({
        title: '',
        amount: '',
        category: ''
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.category) {
      alert('Please fill in all fields');
      return;
    }
    if (editingExpense) {
      updateExpense(editingExpense.id, formData);
      setEditingExpense(null);
    } else {
      addExpense(formData);
    }
    setFormData({
      title: '',
      amount: '',
      category: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <input
        type="text"
        name="title"
        placeholder="Expense Title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        step="0.01"
        required
      />
      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />
      <button type="submit" className="submit-btn">
        {editingExpense ? 'Update Expense' : 'Add Expense'}
      </button>
      {editingExpense && (
        <button
          type="button"
          onClick={() => setEditingExpense(null)}
          className="cancel-btn"
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default ExpenseForm;
