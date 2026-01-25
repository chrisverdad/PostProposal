import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  full_name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['vendor', 'admin', 'user'],
    required: true
  },
  phone: {
    type: String,
    default: ''
  },
  address: {
    type: String,
    default: ''
  },
  profile_photo: {
    type: String,
    default: ''
  },
  is_active: {
    type: Boolean,
    default: true
  },
  // Vendor-specific fields
  vendor_status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: undefined
  },
  business_name: {
    type: String,
    default: ''
  },
  business_type: {
    type: String,
    default: ''
  },
  business_license: {
    type: String,
    default: ''
  },
  years_in_business: {
    type: String,
    default: ''
  },
  approval_notes: {
    type: String,
    default: ''
  },
  approved_by: {
    type: String,
    default: ''
  },
  approved_at: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Transform _id to id and remove __v
userSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('User', userSchema);

