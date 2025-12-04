// contexts/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkUser = async () => {
    setLoading(true);
    const userData = await AsyncStorage.getItem('user');
    const token = await AsyncStorage.getItem('token');
    if (token && userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser(null);
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    // Simulate login (replace with real API if needed)
    const mockUser = { email, displayName: email.split('@')[0], profileImage: '' };
    await AsyncStorage.setItem('token', 'fake-jwt-token');
    await AsyncStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const register = async (email, password, name) => {
    await login(email, password); // same for demo
  };

  const logout = async () => {
    // 🔑 Critical: Remove ALL auth data
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  useEffect(() => {
    checkUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);