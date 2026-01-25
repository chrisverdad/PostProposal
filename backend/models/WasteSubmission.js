import mongoose from 'mongoose';

const wasteSubmissionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  waste_type_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WasteType',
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
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'processed'],
    default: 'pending'
  },
  submitted_at: {
    type: Date,
    default: Date.now
  },
  processed_at: {
    type: Date,
    default: null
  },
  title: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    default: ''
  },
  condition: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

wasteSubmissionSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('WasteSubmission', wasteSubmissionSchema);

