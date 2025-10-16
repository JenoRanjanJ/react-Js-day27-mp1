import React from 'react';
import ExpenseTracker from './components/ExpenseTracker';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <ExpenseTracker />
    </ErrorBoundary>
  );
}

export default App;
