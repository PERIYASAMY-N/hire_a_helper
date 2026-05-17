import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Task description is required'],
      minlength: [20, 'Description must be at least 20 characters'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    category: {
      type: String,
      enum: ['cleaning', 'delivery', 'moving', 'repair', 'shopping', 'other'],
      default: 'other'
    },
    location: {
      type: String,
      required: [true, 'Location is required']
    },
    latitude: Number,
    longitude: Number,
    startTime: {
      type: Date,
      required: [true, 'Start time is required']
    },
    endTime: {
      type: Date,
      required: [true, 'End time is required'],
      validate: {
        validator: function(v) {
          return v > this.startTime;
        },
        message: 'End time must be after start time'
      }
    },
    budget: {
      type: Number,
      required: [true, 'Budget is required'],
      min: [0, 'Budget cannot be negative']
    },
    image: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed', 'cancelled'],
      default: 'open'
    },
    acceptedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    requests: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Request'
    }],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    review: String,
    reviews: [{
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      rating: {
        type: Number,
        min: 1,
        max: 5
      },
      comment: String,
      createdAt: {
        type: Date,
        default: Date.now
      }
    }],
    tags: [String],
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for better query performance
taskSchema.index({ userId: 1, status: 1 });
taskSchema.index({ status: 1, startTime: 1 });
taskSchema.index({ location: 1 });

export default mongoose.model('Task', taskSchema);
