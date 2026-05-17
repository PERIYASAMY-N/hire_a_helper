import React, { useState, useEffect } from 'react';
import { requestService } from '../services/requestService';
import RequestCard from '../components/RequestCard';
import toast from 'react-hot-toast';

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('pending');

  useEffect(() => {
    fetchRequests();
  }, [statusFilter]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await requestService.getReceivedRequests({
        status: statusFilter,
        limit: 20
      });
      setRequests(data.requests);
    } catch (error) {
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId) => {
    try {
      await requestService.acceptRequest(requestId);
      toast.success('Request accepted!');
      fetchRequests();
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  const handleReject = async (requestId) => {
    try {
      await requestService.rejectRequest(requestId);
      toast.success('Request rejected');
      fetchRequests();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Requests Received</h1>
        <p className="text-gray-600">Manage requests from helpers for your tasks</p>
      </div>

      {/* Status Filter */}
      <div className="card-base p-4 flex gap-2 overflow-x-auto">
        {['pending', 'accepted', 'rejected'].map(status => (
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
              onAccept={handleAccept}
              onReject={handleReject}
              variant="received"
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

export default Requests;
