import React from 'react';
import { MessageSquare, MapPin, Clock, DollarSign, Star } from 'lucide-react';
import { formatTimeAgo, formatCurrency } from '../utils/helpers';
import { REQUEST_STATUS_LABELS } from '../utils/constants';

const RequestCard = ({ request, onAccept, onReject, variant = 'received' }) => {
  const statusInfo = REQUEST_STATUS_LABELS[request.status] || {};

  return (
    <div className="card-base p-5 hover:shadow-large transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">
              {variant === 'received'
                ? request.requesterId?.firstName?.[0]
                : request.taskOwnerId?.firstName?.[0]}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-800">
              {variant === 'received'
                ? `${request.requesterId?.firstName} ${request.requesterId?.lastName}`
                : `${request.taskOwnerId?.firstName} ${request.taskOwnerId?.lastName}`}
            </p>
            <p className="text-xs text-gray-500">{formatTimeAgo(request.createdAt)}</p>
          </div>
        </div>

        <div className={`${statusInfo.badge} px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0`}>
          {statusInfo.label}
        </div>
      </div>

      {/* Task Info */}
      {request.taskId && (
        <div className="bg-gray-50 p-3 rounded-lg mb-4">
          <p className="text-sm font-semibold text-gray-800 mb-2">
            {request.taskId.title}
          </p>
          <p className="text-xs text-gray-600 line-clamp-2 mb-2">
            {request.taskId.description}
          </p>
          {request.taskId.location && (
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <MapPin size={14} />
              <span>{request.taskId.location}</span>
            </div>
          )}
        </div>
      )}

      {/* User Rating and Stats */}
      {variant === 'received' && request.requesterId && (
        <div className="flex items-center gap-4 mb-4 text-sm">
          {request.requesterId.rating > 0 && (
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
              <Star size={14} className="text-yellow-500 fill-yellow-500" />
              <span className="font-semibold text-yellow-700">
                {request.requesterId.rating.toFixed(1)}
              </span>
            </div>
          )}
          <div className="text-gray-600">
            <span className="font-semibold">{request.requesterId.completedTasks}</span>
            <span className="text-xs ml-1">tasks completed</span>
          </div>
        </div>
      )}

      {/* Message */}
      {request.message && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-700 flex items-start gap-2">
            <MessageSquare size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <span>{request.message}</span>
          </p>
        </div>
      )}

      {/* Budget Info */}
      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
        <div>
          <p className="text-xs text-gray-600">Proposed Budget</p>
          <p className="font-bold text-primary-600">
            {formatCurrency(request.proposedBudget || request.taskId?.budget)}
          </p>
        </div>
      </div>

      {/* Actions - Only show for pending requests */}
      {request.status === 'pending' && (
        <div className="flex gap-2">
          {variant === 'received' && (
            <>
              <button
                onClick={() => onAccept(request._id)}
                className="flex-1 btn-primary"
              >
                Accept
              </button>
              <button
                onClick={() => onReject(request._id)}
                className="flex-1 btn-outline"
              >
                Decline
              </button>
            </>
          )}
        </div>
      )}

      {/* Rejection Reason */}
      {request.status === 'rejected' && request.rejectionReason && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs text-red-600 font-semibold mb-1">Rejection Reason</p>
          <p className="text-sm text-red-700">{request.rejectionReason}</p>
        </div>
      )}
    </div>
  );
};

export default RequestCard;
