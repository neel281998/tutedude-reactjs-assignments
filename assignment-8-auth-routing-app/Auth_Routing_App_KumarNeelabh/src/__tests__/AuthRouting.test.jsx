import { render, screen, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';
import AppRoutes from '../routes/AppRoutes.jsx';
import * as mockData from '../data/mockData.js';

describe('Authentication, Protected Routing & Advanced Testing', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.restoreAllMocks();
  });

  it('redirects unauthenticated users from /dashboard to /login', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
  });

  it('renders protected dashboard when user is authenticated in Context', () => {
    const user = { id: '101', name: 'Kumar', email: 'demo@tutedude.com', role: 'Member' };
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider initialUser={user}>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/welcome back, kumar/i)).toBeInTheDocument();
  });

  it('reads dynamic route parameter on /profile/:userId', () => {
    const user = { id: '101', name: 'Kumar', email: 'demo@tutedude.com', role: 'Member' };
    render(
      <MemoryRouter initialEntries={['/profile/42']}>
        <AuthProvider initialUser={user}>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /profile #42/i })).toBeInTheDocument();
    expect(screen.getByText('Aarav Verma')).toBeInTheDocument();
  });

  it('handles async order fetch with mocked API and act/waitFor', async () => {
    const spy = jest.spyOn(mockData, 'fetchOrderSummary').mockResolvedValueOnce({
      id: 'ORD-901',
      item: 'Mocked React Kit',
      status: 'Delivered',
      amount: 1499,
      date: '2026-12-12',
    });

    const user = { id: '101', name: 'Kumar', email: 'demo@tutedude.com', role: 'Member' };

    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/order/ORD-901']}>
          <AuthProvider initialUser={user}>
            <AppRoutes />
          </AuthProvider>
        </MemoryRouter>
      );
    });

    await waitFor(() => {
      expect(screen.getByText('Mocked React Kit')).toBeInTheDocument();
    });
    expect(spy).toHaveBeenCalledWith('ORD-901');
  });

  it('renders 404 page for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/non-existent-route']}>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /404/i })).toBeInTheDocument();
  });
});
