import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema(
  {
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task',
      required: [true, 'Task ID is required']
    },
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Requester ID is required']
    },
    taskOwnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Task owner ID is required']
    },
    message: {
      type: String,
      maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    proposedBudget: {
      type: Number,
      min: [0, 'Budget cannot be negative']
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'cancelled'],
      default: 'pending'
    },
    respondedAt: Date,
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rejectionReason: String,
    completedAt: Date,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for efficient queries
requestSchema.index({ taskId: 1, status: 1 });
requestSchema.index({ requesterId: 1, status: 1 });
requestSchema.index({ taskOwnerId: 1, status: 1 });

export default mongoose.model('Request', requestSchema);
