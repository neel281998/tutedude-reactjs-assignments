import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'tutedude_auth_user_v1';

export function AuthProvider({ children, initialUser = null }) {
  const [user, setUser] = useState(() => {
    if (initialUser) return initialUser;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, [user]);

  const login = async (email, password) => {
    await new Promise((r) => setTimeout(r, 200));
    if (!email || !password || password.length < 6) {
      throw new Error('Invalid email or password (min 6 characters).');
    }
    const nextUser = {
      id: '101',
      name: email.split('@')[0].replace(/[._]/g, ' '),
      email,
      role: 'Member',
    };
    setUser(nextUser);
    return nextUser;
  };

  const signup = async (email, password) => {
    await new Promise((r) => setTimeout(r, 200));
    if (!email || !password || password.length < 6) {
      throw new Error('Please provide a valid email and 6+ char password.');
    }
    const nextUser = {
      id: '101',
      name: email.split('@')[0].replace(/[._]/g, ' '),
      email,
      role: 'New Member',
    };
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
