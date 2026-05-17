import React, { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { formatTimeAgo } from '../utils/helpers';
import toast from 'react-hot-toast';
import { User, Mail, Phone, Calendar, Shield } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    admins: 0,
    verified: 0
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAllUsers({ limit: 100 });
      setUsers(data.users);
      
      // Calculate simple stats
      setStats({
        total: data.pagination.total,
        admins: data.users.filter(u => u.role === 'admin').length,
        verified: data.users.filter(u => u.isEmailVerified).length
      });
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Shield className="text-primary-600" />
            Admin Panel
          </h1>
          <p className="text-gray-600">Overview of all registered users and their status</p>
        </div>
        <button 
          onClick={fetchUsers}
          className="btn-outline px-6"
          disabled={loading}
        >
          Refresh Data
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-base p-6 bg-white border-l-4 border-primary-600">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Total Users</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p>
        </div>
        <div className="card-base p-6 bg-white border-l-4 border-green-500">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Verified Accounts</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{stats.verified}</p>
        </div>
        <div className="card-base p-6 bg-white border-l-4 border-purple-500">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Admins</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{stats.admins}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="card-base overflow-hidden bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                    <div className="loader mx-auto mb-2"></div>
                    Loading users list...
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                          user.role === 'admin' ? 'bg-purple-600' : 'bg-primary-600'
                        }`}>
                          {user.firstName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {user.firstName} {user.lastName}
                            {user.role === 'admin' && (
                              <span className="ml-2 text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full uppercase tracking-tighter">
                                Admin
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-gray-500">ID: {user._id.slice(-8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={14} className="text-gray-400" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone size={14} className="text-gray-400" />
                        <span>{user.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.isEmailVerified 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {user.isEmailVerified ? 'Verified' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={14} className="text-gray-400" />
                        <span>{formatTimeAgo(user.createdAt)}</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                    No users found in the system.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
