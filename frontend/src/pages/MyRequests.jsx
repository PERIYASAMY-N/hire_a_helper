import React, { useState, useEffect } from 'react';
import { requestService } from '../services/requestService';
import RequestCard from '../components/RequestCard';
import toast from 'react-hot-toast';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('pending');

  useEffect(() => {
    fetchMyRequests();
  }, [statusFilter]);

  const fetchMyRequests = async () => {
    try {
      setLoading(true);
      const data = await requestService.getSentRequests({
        status: statusFilter,
        limit: 20
      });
      setRequests(data.requests);
    } catch (error) {
      toast.error('Failed to load your requests');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (requestId) => {
    try {
      await requestService.cancelRequest(requestId);
      toast.success('Request cancelled');
      fetchMyRequests();
    } catch (error) {
      toast.error('Failed to cancel request');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Requests</h1>
        <p className="text-gray-600">Track requests you've sent to help with tasks</p>
      </div>

      {/* Status Filter */}
      <div className="card-base p-4 flex gap-2 overflow-x-auto">
        {['pending', 'accepted', 'rejected', 'cancelled'].map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all capitalize ${
              statusFilter === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Requests List */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="loader"></div>
        </div>
      ) : requests.length > 0 ? (
        <div className="space-y-4">
          {requests.map(request => (
            <RequestCard
              key={request._id}
              request={request}
              variant="sent"
            />
          ))}
        </div>
      ) : (
        <div className="card-base p-12 text-center">
          <p className="text-gray-600">No requests in this status yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyRequests;
