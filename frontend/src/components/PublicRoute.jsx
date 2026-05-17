import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * PublicRoute component ensures that authenticated users are redirected
 * away from public-only pages (like Login, Register, OTP Verification)
 * based on their role.
 */
const PublicRoute = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  // Redirect authenticated users away from public routes
  if (isAuthenticated && user) {
    console.log('PublicRoute: Authenticated user redirected based on role:', user.role);
    // Admins go to admin dashboard, regular users go to standard dashboard
    return <Navigate to={user.role === 'admin' ? '/admin-dashboard' : '/dashboard'} replace />;
  }

  return children;
};

export default PublicRoute;
