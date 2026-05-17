import express from 'express';
import {
  createTask,
  getFeed,
  getMyTasks,
  getTaskDetail,
  updateTask,
  deleteTask,
  completeTask
} from '../controllers/taskController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All task routes require authentication
router.use(verifyToken);

// Create task
router.post('/', createTask);

// Get feed (all tasks)
router.get('/feed', getFeed);

// Get user's tasks
router.get('/my-tasks', getMyTasks);

// Get task detail
router.get('/:id', getTaskDetail);

// Update task
router.put('/:id', updateTask);

// Delete task
router.delete('/:id', deleteTask);

// Complete task
router.put('/:id/complete', completeTask);

export default router;
