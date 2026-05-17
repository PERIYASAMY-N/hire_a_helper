import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }

  // Check if authenticated and is admin
  if (!isAuthenticated || !user || user.role !== 'admin') {
    console.log('Access Denied: Not an admin or not authenticated');
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
