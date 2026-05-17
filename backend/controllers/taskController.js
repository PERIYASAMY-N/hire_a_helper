import Task from '../models/Task.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import { v2 as cloudinary } from 'cloudinary';

// @desc Create a new task
// @route POST /api/tasks
// @access Private
export const createTask = async (req, res) => {
  try {
    const { title, description, category, location, startTime, endTime, budget, tags } = req.body;
    const userId = req.userId;

    // Validation
    if (!title || !description || !location || !startTime || !endTime || !budget) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    // Validate dates
    const start = new Date(startTime);
    const end = new Date(endTime);
    
    if (start >= end) {
      return res.status(400).json({ message: 'End time must be after start time' });
    }

    if (start < new Date()) {
      return res.status(400).json({ message: 'Start time cannot be in the past' });
    }

    // Handle image upload
    let imageUrl = null;
    if (req.files && req.files.image) {
      try {
        const result = await cloudinary.uploader.upload_stream({
          resource_type: 'auto',
          folder: 'hirehelper/tasks'
        }, async (error, result) => {
          if (error) throw error;
          return result.secure_url;
        }).end(req.files.image.data);
        
        imageUrl = result?.secure_url;
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        // Continue without image if upload fails
      }
    }

    // Create task
    const task = new Task({
      userId,
      title: title.trim(),
      description: description.trim(),
      category: category || 'other',
      location: location.trim(),
      startTime: start,
      endTime: end,
      budget: parseFloat(budget),
      image: imageUrl,
      tags: tags ? tags.split(',').map(t => t.trim()) : []
    });

    await task.save();
    await task.populate('userId', 'firstName lastName profilePic rating');

    res.status(201).json({
      message: 'Task created successfully',
      task
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Get all tasks (Feed)
// @route GET /api/tasks/feed
// @access Private
export const getFeed = async (req, res) => {
  try {
    const { category, location, page = 1, limit = 10 } = req.query;
    const userId = req.userId;

    // Build filter
    const filter = {
      status: 'open',
      userId: { $ne: userId } // Exclude user's own tasks
    };

    if (category) filter.category = category;
    if (location) filter.location = new RegExp(location, 'i');

    const skip = (page - 1) * limit;

    const tasks = await Task.find(filter)
      .populate('userId', 'firstName lastName profilePic rating')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Task.countDocuments(filter);

    res.status(200).json({
      tasks,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get feed error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Get user's tasks
// @route GET /api/tasks/my-tasks
// @access Private
export const getMyTasks = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const userId = req.userId;

    const filter = { userId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const tasks = await Task.find(filter)
      .populate('userId', 'firstName lastName profilePic rating')
      .populate('acceptedBy', 'firstName lastName profilePic')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Task.countDocuments(filter);

    res.status(200).json({
      tasks,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get my tasks error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Get task detail
// @route GET /api/tasks/:id
// @access Private
export const getTaskDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id)
      .populate('userId', 'firstName lastName profilePic rating bio')
      .populate('acceptedBy', 'firstName lastName profilePic rating')
      .populate({
        path: 'requests',
        populate: {
          path: 'requesterId',
          select: 'firstName lastName profilePic rating'
        }
      })
      .populate('reviews.userId', 'firstName lastName profilePic');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ task });
  } catch (error) {
    console.error('Get task detail error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Update task
// @route PUT /api/tasks/:id
// @access Private
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, location, startTime, endTime, budget, status } = req.body;
    const userId = req.userId;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    // Cannot update completed or cancelled tasks
    if (['completed', 'cancelled'].includes(task.status)) {
      return res.status(400).json({ message: `Cannot update ${task.status} tasks` });
    }

    // Update fields
    if (title) task.title = title.trim();
    if (description) task.description = description.trim();
    if (location) task.location = location.trim();
    if (startTime && endTime) {
      const start = new Date(startTime);
      const end = new Date(endTime);
      if (start >= end) {
        return res.status(400).json({ message: 'End time must be after start time' });
      }
      task.startTime = start;
      task.endTime = end;
    }
    if (budget) task.budget = parseFloat(budget);
    if (status && ['open', 'in-progress', 'completed', 'cancelled'].includes(status)) {
      task.status = status;
    }

    await task.save();
    await task.populate('userId', 'firstName lastName profilePic');

    res.status(200).json({
      message: 'Task updated successfully',
      task
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Delete task
// @route DELETE /api/tasks/:id
// @access Private
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this task' });
    }

    // Only open tasks can be deleted
    if (task.status !== 'open') {
      return res.status(400).json({ message: 'Cannot delete non-open tasks' });
    }

    await Task.findByIdAndDelete(id);

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc Complete task
// @route PUT /api/tasks/:id/complete
// @access Private
export const completeTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, review } = req.body;
    const userId = req.userId;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (task.status !== 'in-progress') {
      return res.status(400).json({ message: 'Only in-progress tasks can be completed' });
    }

    // Update task
    task.status = 'completed';
    if (rating && review) {
      task.reviews.push({
        userId,
        rating: parseInt(rating),
        comment: review
      });
    }

    await task.save();

    // Update user's completed tasks
    if (task.acceptedBy) {
      await User.findByIdAndUpdate(task.acceptedBy, { $inc: { completedTasks: 1 } });
      
      // Send notification
      await Notification.create({
        userId: task.acceptedBy,
        type: 'task_completed',
        title: 'Task Completed',
        message: `Your task "${task.title}" has been marked as completed`,
        relatedTaskId: task._id
      });
    }

    res.status(200).json({
      message: 'Task completed successfully',
      task
    });
  } catch (error) {
    console.error('Complete task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
