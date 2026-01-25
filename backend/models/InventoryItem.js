import mongoose from 'mongoose';

const quantityHistorySchema = new mongoose.Schema({
  adjustment_type: {
    type: String,
    enum: ['add', 'subtract', 'set'],
    required: true
  },
  quantity_change: {
    type: Number,
    required: true
  },
  previous_quantity: {
    type: Number,
    required: true
  },
  new_quantity: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  adjusted_by: {
    type: String,
    required: true
  },
  adjusted_at: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    default: ''
  }
}, { _id: false });

const inventoryItemSchema = new mongoose.Schema({
  vendor_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product_name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['compost', 'fertilizer', 'preserved_food', 'processed_food', 'other'],
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  unit: {
    type: String,
    enum: ['kg', 'bags', 'bottles', 'pieces', 'jars', 'boxes'],
    required: true
  },
  price_per_unit: {
    type: Number,
    required: true,
    min: 0
  },
  total_value: {
    type: Number,
    required: true,
    min: 0
  },
  source_waste_submission_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SourceWasteSubmission',
    default: null
  },
  image_url: {
    type: String,
    default: ''
  },
  is_available: {
    type: Boolean,
    default: true
  },
  quantity_history: {
    type: [quantityHistorySchema],
    default: []
  }
}, {
  timestamps: true
});

inventoryItemSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('InventoryItem', inventoryItemSchema);

