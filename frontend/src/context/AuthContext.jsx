import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginAdmin, verifyAdmin } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('pawnest_admin_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const res = await verifyAdmin();
          setAdminUser(res.data.user);
        } catch (err) {
          console.error("Token verification failed", err);
          logout();
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, [token]);

  const login = async (username, password) => {
    const res = await loginAdmin({ username, password });
    const receivedToken = res.data.token;
    localStorage.setItem('pawnest_admin_token', receivedToken);
    setToken(receivedToken);
    setAdminUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('pawnest_admin_token');
    setToken(null);
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminUser, token, login, logout, loading, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
