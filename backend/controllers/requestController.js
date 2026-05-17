import Request from '../models/Request.js';
import Task from '../models/Task.js';
import Notification from '../models/Notification.js';

// @desc Send request for a task
// @route POST /api/requests
// @access Private
export const sendRequest = async (req, res) => {
  try {
    const { taskId, message, proposedBudget } = req.body;
    const requesterId = req.userId;

    if (!taskId) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    // Check if task exists
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Cannot request own task
    if (task.userId.toString() === requesterId) {
      return res.status(400).json({ message: 'Cannot request your own task' });
    }

    // Check if task is open
    if (task.status !== 'open') {
      return res.status(400).json({ message: 'Task is not available for requests' });
    }

    // Check if already requested
    const existingRequest = await Request.findOne({
      taskId,
      requesterId,
      status: { $in: ['pending', 'accepted'] }
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'You have already sent a request for this task' });
    }

    // Create request
    const request = new Request({
      taskId,
      requesterId,
      taskOwnerId: task.userId,
      message: message?.trim(),
      proposedBudget: proposedBudget ? parseFloat(proposedBudget) : task.budget
    });

    await request.save();
    await request.populate('requesterId', 'firstName lastName profilePic rating');
    await request.populate('taskId', 'title');

    // Add request to task
    task.requests.push(request._id);
    await task.save();

    // Send notification to task owner
    await Notification.create({
      userId: task.userId,
      type: 'request',
      title: 'New Request',
      message: `Someone requested to help with your task "${task.title}"`,
      relatedTaskId: task._id,
      relatedRequestId: request._id,
      relatedUserId: requesterId
    });

    res.status(201).json({
      message: 'Request sent successfully',
      request
    });
  } catch (error) {
    console.error('Send request error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Get requests for user's tasks
// @route GET /api/requests/received
// @access Private
export const getReceivedRequests = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const userId = req.userId;

    const filter = { taskOwnerId: userId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const requests = await Request.find(filter)
      .populate('taskId', 'title description')
      .populate('requesterId', 'firstName lastName profilePic rating completedTasks')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Request.countDocuments(filter);

    res.status(200).json({
      requests,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get received requests error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Get user's sent requests
// @route GET /api/requests/sent
// @access Private
export const getSentRequests = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const requesterId = req.userId;

    const filter = { requesterId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const requests = await Request.find(filter)
      .populate('taskId', 'title description location budget')
      .populate('taskOwnerId', 'firstName lastName profilePic rating')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Request.countDocuments(filter);

    res.status(200).json({
      requests,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get sent requests error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Accept request
// @route PUT /api/requests/:id/accept
// @access Private
export const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user is task owner
    if (request.taskOwnerId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to accept this request' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is already processed' });
    }

    // Update request
    request.status = 'accepted';
    request.respondedAt = new Date();
    request.respondedBy = userId;
    await request.save();

    // Update task
    const task = await Task.findById(request.taskId);
    if (task) {
      task.status = 'in-progress';
      task.acceptedBy = request.requesterId;
      
      // Reject other requests for this task
      await Request.updateMany(
        {
          taskId: request.taskId,
          _id: { $ne: id },
          status: 'pending'
        },
        {
          status: 'rejected',
          rejectionReason: 'Task accepted by another helper',
          respondedAt: new Date(),
          respondedBy: userId
        }
      );

      await task.save();
    }

    // Send notification to requester
    await Notification.create({
      userId: request.requesterId,
      type: 'accepted',
      title: 'Request Accepted',
      message: `Your request for task has been accepted`,
      relatedTaskId: request.taskId,
      relatedRequestId: request._id,
      relatedUserId: userId
    });

    // Notify rejected requesters
    const rejectedRequests = await Request.find({
      taskId: request.taskId,
      status: 'rejected',
      _id: { $ne: id }
    });

    for (const rejReq of rejectedRequests) {
      await Notification.create({
        userId: rejReq.requesterId,
        type: 'rejected',
        title: 'Request Rejected',
        message: 'Your request was rejected as another helper was selected',
        relatedTaskId: request.taskId,
        relatedRequestId: rejReq._id
      });
    }

    await request.populate('requesterId', 'firstName lastName profilePic');
    await request.populate('taskId', 'title');

    res.status(200).json({
      message: 'Request accepted successfully',
      request
    });
  } catch (error) {
    console.error('Accept request error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Reject request
// @route PUT /api/requests/:id/reject
// @access Private
export const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const userId = req.userId;

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user is task owner
    if (request.taskOwnerId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to reject this request' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Request is already processed' });
    }

    // Update request
    request.status = 'rejected';
    request.rejectionReason = reason?.trim();
    request.respondedAt = new Date();
    request.respondedBy = userId;
    await request.save();

    // Send notification to requester
    await Notification.create({
      userId: request.requesterId,
      type: 'rejected',
      title: 'Request Rejected',
      message: 'Your request was not accepted',
      relatedTaskId: request.taskId,
      relatedRequestId: request._id
    });

    await request.populate('requesterId', 'firstName lastName profilePic');

    res.status(200).json({
      message: 'Request rejected successfully',
      request
    });
  } catch (error) {
    console.error('Reject request error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Cancel request
// @route PUT /api/requests/:id/cancel
// @access Private
export const cancelRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user is requester
    if (request.requesterId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to cancel this request' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Can only cancel pending requests' });
    }

    // Update request
    request.status = 'cancelled';
    await request.save();

    res.status(200).json({
      message: 'Request cancelled successfully',
      request
    });
  } catch (error) {
    console.error('Cancel request error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Get request detail
// @route GET /api/requests/:id
// @access Private
export const getRequestDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await Request.findById(id)
      .populate('taskId')
      .populate('requesterId', 'firstName lastName profilePic rating bio completedTasks')
      .populate('taskOwnerId', 'firstName lastName profilePic rating');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.status(200).json({ request });
  } catch (error) {
    console.error('Get request detail error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
