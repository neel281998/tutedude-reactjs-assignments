export const SAMPLE_USERS = {
  '101': {
    id: '101',
    name: 'Kumar Neelabh',
    role: 'Frontend Developer',
    email: 'demo@tutedude.com',
    city: 'Bengaluru',
    joined: 'Jan 2025',
  },
  '42': {
    id: '42',
    name: 'Aarav Verma',
    role: 'React Mentor',
    email: 'aarav@tutedude.com',
    city: 'Pune',
    joined: 'Aug 2024',
  },
};

export const SAMPLE_ORDERS = [
  { id: 'ORD-901', item: 'React Mastery Course Kit', status: 'Delivered', amount: 1499, date: '2026-12-12' },
  { id: 'ORD-902', item: 'Frontend Interview Handbook', status: 'Shipped', amount: 699, date: '2026-12-21' },
  { id: 'ORD-903', item: 'Mechanical Keycap Set', status: 'Processing', amount: 2299, date: '2026-12-29' },
];

export async function fetchOrderSummary(orderId) {
  await new Promise((r) => setTimeout(r, 80));
  const found = SAMPLE_ORDERS.find((o) => o.id === orderId);
  if (!found) {
    throw new Error('Order not found');
  }
  return found;
}
