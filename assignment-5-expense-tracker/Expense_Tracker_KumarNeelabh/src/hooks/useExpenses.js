import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { SEED_EXPENSES } from '../utils/constants.js';

export function useExpenses() {
  const [expenses, setExpenses] = useLocalStorage('tutedude_expenses_v1', SEED_EXPENSES);

  const addExpense = useCallback(
    (expense) => {
      const newEntry = {
        ...expense,
        id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        amount: Number(expense.amount),
        marked: false,
      };
      setExpenses((prev) => [newEntry, ...prev]);
    },
    [setExpenses]
  );

  const updateExpense = useCallback(
    (id, updated) => {
      setExpenses((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, ...updated, amount: Number(updated.amount) }
            : item
        )
      );
    },
    [setExpenses]
  );

  const deleteExpense = useCallback(
    (id) => {
      setExpenses((prev) => prev.filter((item) => item.id !== id));
    },
    [setExpenses]
  );

  const toggleMarkExpense = useCallback(
    (id) => {
      setExpenses((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, marked: !item.marked } : item
        )
      );
    },
    [setExpenses]
  );

  const resetDemoData = useCallback(() => {
    setExpenses(SEED_EXPENSES);
  }, [setExpenses]);

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    toggleMarkExpense,
    resetDemoData,
  };
}
