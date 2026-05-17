import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = () => {
      const storedUser = authService.getUser();
      const token = authService.getAuthToken();

      if (storedUser && token) {
        console.log('Auth Initialized: User role =', storedUser.role);
        setUser(storedUser);
        setIsAuthenticated(true);
      } else {
        console.log('Auth Initialization: No session found');
      }

      setLoading(false);
    };

    initializeAuth();
  }, []);

  const register = async (userData) => {
    try {
      setError(null);
      const response = await authService.register(userData);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      setError(message);
      throw err;
    }
  };

  const verifyOTP = async (userId, otp) => {
    try {
      setError(null);
      const response = await authService.verifyOTP(userId, otp);
      setUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'OTP verification failed';
      setError(message);
      throw err;
    }
  };

  const resendOTP = async (userId) => {
    try {
      setError(null);
      const response = await authService.resendOTP(userId);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to resend OTP';
      setError(message);
      throw err;
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const response = await authService.login(email, password);
      console.log('AuthContext Login successful: Role =', response.user?.role);
      setUser(response.user);
      setIsAuthenticated(true);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      throw err;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  };

  const updateProfile = async (profileData) => {
    try {
      setError(null);
      const response = await authService.updateProfile(profileData);
      setUser(response.user);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Profile update failed';
      setError(message);
      throw err;
    }
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated,
    register,
    verifyOTP,
    resendOTP,
    login,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
