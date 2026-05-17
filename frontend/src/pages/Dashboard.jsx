import React, { useState, useEffect } from 'react';
import { Briefcase, Users, CheckSquare, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/taskService';
import { requestService } from '../services/requestService';
import TaskCard from '../components/TaskCard';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    myTasks: 0,
    receivedRequests: 0,
    completedTasks: 0,
    rating: 0
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch my tasks
        const tasksData = await taskService.getMyTasks({ limit: 3 });
        setRecentTasks(tasksData.tasks);
        setStats(prev => ({ ...prev, myTasks: tasksData.pagination.total }));

        // Fetch received requests
        const requestsData = await requestService.getReceivedRequests({ limit: 1, status: 'pending' });
        setStats(prev => ({ ...prev, receivedRequests: requestsData.pagination.total }));

        // Set user stats
        setStats(prev => ({
          ...prev,
          completedTasks: user?.completedTasks || 0,
          rating: user?.rating || 0
        }));
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card-base p-6 hover:shadow-large transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 text-white shadow-large">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-primary-100">
          You're doing great! Keep helping people and earning rewards.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Briefcase}
          label="Active Tasks"
          value={stats.myTasks}
          color="bg-blue-500"
        />
        <StatCard
          icon={Users}
          label="Pending Requests"
          value={stats.receivedRequests}
          color="bg-green-500"
        />
        <StatCard
          icon={CheckSquare}
          label="Completed Tasks"
          value={stats.completedTasks}
          color="bg-purple-500"
        />
        <StatCard
          icon={TrendingUp}
          label="Your Rating"
          value={stats.rating.toFixed(1)}
          color="bg-amber-500"
        />
      </div>

      {/* Recent Tasks */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Tasks</h2>
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="loader"></div>
          </div>
        ) : recentTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentTasks.map(task => (
              <TaskCard key={task._id} task={task} variant="my-tasks" />
            ))}
          </div>
        ) : (
          <div className="card-base p-12 text-center">
            <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No tasks yet. Create one to get started!</p>
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-bold text-blue-900 mb-3">💡 Tips to Get Started</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>✓ Create a task to connect with helpers in your area</li>
          <li>✓ Browse the feed to find tasks that match your skills</li>
          <li>✓ Respond to requests quickly to increase your rating</li>
          <li>✓ Complete tasks successfully to build your reputation</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
