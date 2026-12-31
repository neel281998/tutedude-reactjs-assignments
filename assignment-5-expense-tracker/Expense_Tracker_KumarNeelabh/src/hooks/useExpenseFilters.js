import { useState, useMemo } from 'react';

export function useExpenseFilters(expenses) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const filteredExpenses = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = expenses.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (query && !item.title.toLowerCase().includes(query) && !item.category.toLowerCase().includes(query)) {
        return false;
      }
      if (fromDate && item.date < fromDate) return false;
      if (toDate && item.date > toDate) return false;
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'date-desc') sorted.sort((a, b) => b.date.localeCompare(a.date));
    else if (sortBy === 'date-asc') sorted.sort((a, b) => a.date.localeCompare(b.date));
    else if (sortBy === 'amount-desc') sorted.sort((a, b) => b.amount - a.amount);
    else if (sortBy === 'amount-asc') sorted.sort((a, b) => a.amount - b.amount);
    else if (sortBy === 'category') sorted.sort((a, b) => a.category.localeCompare(b.category));
    return sorted;
  }, [expenses, search, category, fromDate, toDate, sortBy]);

  const totalSpending = useMemo(
    () => filteredExpenses.reduce((sum, item) => sum + item.amount, 0),
    [filteredExpenses]
  );

  const overallTotal = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  const monthlySummary = useMemo(() => {
    const buckets = {};
    expenses.forEach((item) => {
      const month = item.date.slice(0, 7);
      buckets[month] = (buckets[month] || 0) + item.amount;
    });
    return Object.entries(buckets)
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([month, total]) => ({ month, total }));
  }, [expenses]);

  const categoryBreakdown = useMemo(() => {
    const totals = {};
    filteredExpenses.forEach((item) => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
    });
    return Object.entries(totals)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total);
  }, [filteredExpenses]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setFromDate('');
    setToDate('');
    setSortBy('date-desc');
  };

  return {
    search,
    setSearch,
    category,
    setCategory,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    sortBy,
    setSortBy,
    resetFilters,
    filteredExpenses,
    totalSpending,
    overallTotal,
    monthlySummary,
    categoryBreakdown,
  };
}
