import mongoose from 'mongoose';

const sourceWasteSubmissionSchema = new mongoose.Schema({
  vendor_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WasteCategory',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  unit: {
    type: String,
    enum: ['kg', 'pieces', 'baskets', 'bags', 'boxes', 'liters'],
    required: true
  },
  condition: {
    type: String,
    enum: ['fresh', 'slightly_damaged', 'overripe', 'bruised', 'expired', 'other'],
    required: true
  },
  location: {
    type: String,
    required: true
  },
  pickup_date: {
    type: Date,
    required: true
  },
  estimated_value: {
    type: Number,
    default: 0
  },
  image_url: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'collected', 'processed'],
    default: 'pending'
  },
  admin_notes: {
    type: String,
    default: ''
  },
  rejection_reason: {
    type: String,
    default: ''
  },
  actual_value: {
    type: Number,
    default: null
  },
  submitted_at: {
    type: Date,
    default: Date.now
  },
  processed_at: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

sourceWasteSubmissionSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('SourceWasteSubmission', sourceWasteSubmissionSchema);

