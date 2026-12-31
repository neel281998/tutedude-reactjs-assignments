import { useState } from 'react';
import { useExpenses } from './hooks/useExpenses.js';
import { useExpenseFilters } from './hooks/useExpenseFilters.js';
import ExpenseForm from './components/ExpenseForm.jsx';
import Summary from './components/Summary.jsx';
import CategoryChart from './components/CategoryChart.jsx';
import Filters from './components/Filters.jsx';
import ExpenseList from './components/ExpenseList.jsx';

export default function App() {
  const {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    toggleMarkExpense,
    resetDemoData,
  } = useExpenses();

  const filters = useExpenseFilters(expenses);
  const [editingExpense, setEditingExpense] = useState(null);

  const recurringCount = expenses.filter((e) => e.recurring).length;

  const handleUpdate = (id, data) => {
    updateExpense(id, data);
    setEditingExpense(null);
  };

  return (
    <div className="page">
      <main className="container">
        <header className="header">
          <span className="eyebrow">Custom React Hooks &amp; LocalStorage</span>
          <h1>Personal Expense Tracker</h1>
          <p>
            Powered by <code>useLocalStorage</code>, <code>useFormInput</code>,{' '}
            <code>useExpenses</code>, and <code>useExpenseFilters</code>.
          </p>
        </header>

        <Summary
          filteredTotal={filters.totalSpending}
          overallTotal={filters.overallTotal}
          count={filters.filteredExpenses.length}
          recurringCount={recurringCount}
          monthlySummary={filters.monthlySummary}
        />

        <div className="main-grid">
          <div className="side-col">
            <ExpenseForm
              editingExpense={editingExpense}
              onAdd={addExpense}
              onUpdate={handleUpdate}
              onCancelEdit={() => setEditingExpense(null)}
            />
            <CategoryChart
              breakdown={filters.categoryBreakdown}
              total={filters.totalSpending}
            />
          </div>

          <div className="content-col">
            <Filters
              search={filters.search}
              onSearchChange={filters.setSearch}
              category={filters.category}
              onCategoryChange={filters.setCategory}
              fromDate={filters.fromDate}
              onFromDateChange={filters.setFromDate}
              toDate={filters.toDate}
              onToDateChange={filters.setToDate}
              sortBy={filters.sortBy}
              onSortChange={filters.setSortBy}
              onReset={filters.resetFilters}
            />

            <ExpenseList
              expenses={filters.filteredExpenses}
              onToggleMark={toggleMarkExpense}
              onEdit={setEditingExpense}
              onDelete={deleteExpense}
              onResetDemo={resetDemoData}
            />
          </div>
        </div>

        <footer className="footer">
          Tutedude React.js Assignment 5 &bull; Kumar Neelabh
        </footer>
      </main>
    </div>
  );
}
