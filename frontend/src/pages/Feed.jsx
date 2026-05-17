import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { taskService } from '../services/taskService';
import TaskCard from '../components/TaskCard';
import { TASK_CATEGORIES } from '../utils/constants';
import toast from 'react-hot-toast';

const Feed = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    search: ''
  });

  useEffect(() => {
    fetchTasks();
  }, [page]);

  useEffect(() => {
    applyFilters();
  }, [filters, tasks]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getFeed({
        page,
        limit: 12
      });
      setTasks(data.tasks);
      setTotal(data.pagination.total);
    } catch (error) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...tasks];

    if (filters.category) {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    if (filters.location) {
      filtered = filtered.filter(t =>
        t.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.search) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        t.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredTasks(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Browse Tasks</h1>
        <p className="text-gray-600">Find tasks that match your skills and earn money</p>
      </div>

      {/* Search and Filters */}
      <div className="card-base p-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search tasks by title or description..."
            className="input-base pl-10"
          />
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="input-base"
            >
              <option value="">All Categories</option>
              {TASK_CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              placeholder="Enter city or area..."
              className="input-base"
            />
          </div>
        </div>

        {/* Clear Filters Button */}
        {(filters.category || filters.location || filters.search) && (
          <button
            onClick={() => setFilters({ category: '', location: '', search: '' })}
            className="text-sm text-primary-600 font-semibold hover:text-primary-700"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Tasks Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="loader"></div>
        </div>
      ) : filteredTasks.length > 0 ? (
        <>
          <div>
            <p className="text-sm text-gray-600 mb-4">
              Showing {filteredTasks.length} of {total} tasks
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTasks.map(task => (
                <TaskCard key={task._id} task={task} />
              ))}
            </div>
          </div>

          {/* Pagination */}
          {total > 12 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-gray-600">
                Page {page} of {Math.ceil(total / 12)}
              </span>
              <button
                onClick={() => setPage(p => p + 1)}
                disabled={page >= Math.ceil(total / 12)}
                className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="card-base p-12 text-center">
          <Filter size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600">No tasks found. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
};

export default Feed;
