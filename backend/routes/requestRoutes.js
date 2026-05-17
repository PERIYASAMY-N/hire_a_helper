import express from 'express';
import {
  sendRequest,
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
  cancelRequest,
  getRequestDetail
} from '../controllers/requestController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All request routes require authentication
router.use(verifyToken);

// Send request
router.post('/', sendRequest);

// Get received requests
router.get('/received', getReceivedRequests);

// Get sent requests
router.get('/sent', getSentRequests);

// Get request detail
router.get('/:id', getRequestDetail);

// Accept request
router.put('/:id/accept', acceptRequest);

// Reject request
router.put('/:id/reject', rejectRequest);

// Cancel request
router.put('/:id/cancel', cancelRequest);

export default router;
