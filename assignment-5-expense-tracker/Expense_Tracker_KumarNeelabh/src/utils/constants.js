export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Bills & Utilities',
  'Shopping',
  'Health',
  'Entertainment',
  'Education',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  Transport: '#0ea5e9',
  'Bills & Utilities': '#6366f1',
  Shopping: '#ec4899',
  Health: '#10b981',
  Entertainment: '#8b5cf6',
  Education: '#f59e0b',
};

export const SEED_EXPENSES = [
  {
    id: 'exp-1',
    title: 'Monthly Fiber Broadband',
    amount: 999,
    category: 'Bills & Utilities',
    date: '2026-12-03',
    marked: false,
    recurring: true,
  },
  {
    id: 'exp-2',
    title: 'Organic Groceries & Vegetables',
    amount: 1450,
    category: 'Food & Dining',
    date: '2026-12-10',
    marked: true,
    recurring: false,
  },
  {
    id: 'exp-3',
    title: 'Metro Card Recharge',
    amount: 600,
    category: 'Transport',
    date: '2026-12-14',
    marked: false,
    recurring: true,
  },
  {
    id: 'exp-4',
    title: 'React Architecture Course Book',
    amount: 850,
    category: 'Education',
    date: '2026-12-18',
    marked: true,
    recurring: false,
  },
  {
    id: 'exp-5',
    title: 'Coffee & Lunch with Team',
    amount: 720,
    category: 'Food & Dining',
    date: '2026-12-22',
    marked: false,
    recurring: false,
  },
  {
    id: 'exp-6',
    title: 'Gym Membership Renewal',
    amount: 1800,
    category: 'Health',
    date: '2026-11-28',
    marked: false,
    recurring: true,
  },
];

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
