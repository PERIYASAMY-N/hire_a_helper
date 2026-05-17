import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Star, User } from 'lucide-react';
import { formatTimeAgo, formatCurrency } from '../utils/helpers';
import { TASK_STATUS_LABELS } from '../utils/constants';

const TaskCard = ({ task, variant = 'default' }) => {
  const statusInfo = TASK_STATUS_LABELS[task.status] || {};

  return (
    <Link to={`/task/${task._id}`}>
      <div className="card-base p-5 hover:shadow-large cursor-pointer transition-all duration-300 group">
        {/* Header with image and status */}
        {task.image && (
          <div className="relative mb-4 overflow-hidden rounded-lg h-48 bg-gray-200">
            <img
              src={task.image}
              alt={task.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className={`absolute top-3 right-3 ${statusInfo.badge} px-3 py-1 rounded-full text-xs font-semibold`}>
              {statusInfo.label}
            </div>
          </div>
        )}

        {/* Title and Description */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-2 group-hover:text-primary-600 transition">
            {task.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
            {task.description}
          </p>
        </div>

        {/* Task Details Grid */}
        <div className="space-y-2 mb-4 text-sm">
          {/* Location */}
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin size={16} className="text-primary-600" />
            <span className="truncate">{task.location}</span>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-2 text-gray-600">
            <Clock size={16} className="text-primary-600" />
            <span>
              {new Date(task.startTime).toLocaleDateString()} •{' '}
              {new Date(task.startTime).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>

          {/* Budget */}
          <div className="flex items-center gap-2 text-gray-600">
            <DollarSign size={16} className="text-primary-600" />
            <span className="font-semibold text-gray-800">
              {formatCurrency(task.budget)}
            </span>
          </div>
        </div>

        {/* Footer - User and Rating */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                {task.userId?.firstName?.[0]}
              </span>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-gray-800">
                {task.userId?.firstName}
              </p>
              <p className="text-xs text-gray-500">
                {formatTimeAgo(task.createdAt)}
              </p>
            </div>
          </div>

          {task.userId?.rating > 0 && (
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
              <Star size={14} className="text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-semibold text-yellow-700">
                {task.userId.rating.toFixed(1)}
              </span>
            </div>
          )}
        </div>

        {/* Request count if variant is 'my-tasks' */}
        {variant === 'my-tasks' && task.requests && (
          <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">
              {task.requests.length} request{task.requests.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default TaskCard;
