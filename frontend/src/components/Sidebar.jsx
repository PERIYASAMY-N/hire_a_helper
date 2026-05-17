import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Briefcase,
  CheckSquare,
  MessageSquare,
  Plus,
  Settings,
  Shield,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user } = useAuth();

  const navigationItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/feed', icon: Briefcase, label: 'Feed' },
    { path: '/my-tasks', icon: CheckSquare, label: 'My Tasks' },
    { path: '/requests', icon: MessageSquare, label: 'Requests' },
    { path: '/my-requests', icon: MessageSquare, label: 'My Requests' }
  ];

  const adminItems = [
    { path: '/admin/users', icon: Shield, label: 'Admin Panel' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative top-16 md:top-0 left-0 w-64 h-[calc(100vh-64px)] md:h-screen bg-white shadow-soft transform transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6">
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="md:hidden absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={24} />
          </button>

          {/* Main Navigation */}
          <nav className="space-y-2 mt-8 md:mt-0">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? 'bg-primary-100 text-primary-700 border-l-4 border-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}

            {/* Admin Section */}
            {user?.role === 'admin' && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Administration
                </p>
                {adminItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                      isActive(item.path)
                        ? 'bg-purple-100 text-purple-700 border-l-4 border-purple-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </nav>

          {/* Action Button */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <Link
              to="/add-task"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              <Plus size={20} />
              <span>Add Task</span>
            </Link>
          </div>

          {/* Settings Section */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <Link
              to="/settings"
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                isActive('/settings')
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Settings size={20} />
              <span>Settings</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
