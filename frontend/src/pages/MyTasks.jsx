import React, { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';
import TaskCard from '../components/TaskCard';
import { TASK_STATUS } from '../utils/constants';
import toast from 'react-hot-toast';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('open');

  useEffect(() => {
    fetchMyTasks();
  }, [statusFilter]);

  const fetchMyTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getMyTasks({
        status: statusFilter,
        limit: 20
      });
      setTasks(data.tasks);
    } catch (error) {
      toast.error('Failed to load your tasks');
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { value: 'open', label: 'Open' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Tasks</h1>
        <p className="text-gray-600">Manage and track your posted tasks</p>
      </div>

      {/* Status Filter */}
      <div className="card-base p-4 flex gap-2 overflow-x-auto">
        {statusOptions.map(option => (
          <button
            key={option.value}
            onClick={() => setStatusFilter(option.value)}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
              statusFilter === option.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Tasks Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="loader"></div>
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map(task => (
            <TaskCard key={task._id} task={task} variant="my-tasks" />
          ))}
        </div>
      ) : (
        <div className="card-base p-12 text-center">
          <p className="text-gray-600">No tasks in this status yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyTasks;
