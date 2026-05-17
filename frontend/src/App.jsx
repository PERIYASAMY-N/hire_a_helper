import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import AdminRoute from './components/AdminRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import OTPVerification from './pages/OTPVerification';
import Dashboard from './pages/Dashboard';
import Feed from './pages/Feed';
import MyTasks from './pages/MyTasks';
import Requests from './pages/Requests';
import MyRequests from './pages/MyRequests';
import AddTask from './pages/AddTask';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';

// Styles
import './styles/globals.css';
import './styles/animations.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <Toaster
            position="top-right"
            reverseOrder={false}
            gutter={8}
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color: '#1f2937',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
              }
            }}
          />

          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/otp-verification" element={<PublicRoute><OTPVerification /></PublicRoute>} />

            {/* Protected Routes */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <div className="flex h-screen bg-gray-50">
                    <Sidebar
                      isOpen={sidebarOpen}
                      onClose={() => setSidebarOpen(false)}
                    />
                    <div className="flex-1 flex flex-col overflow-hidden">
                      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
                      <main className="flex-1 overflow-auto">
                        <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
                          <Routes>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/feed" element={<Feed />} />
                            <Route path="/my-tasks" element={<MyTasks />} />
                            <Route path="/requests" element={<Requests />} />
                            <Route path="/my-requests" element={<MyRequests />} />
                            <Route path="/add-task" element={<AddTask />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route
                              path="/admin-dashboard"
                              element={
                                <AdminRoute>
                                  <AdminDashboard />
                                </AdminRoute>
                              }
                            />
                            <Route path="/" element={<Navigate to="/dashboard" replace />} />
                          </Routes>
                        </div>
                      </main>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
