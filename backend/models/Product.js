import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    enum: ['compost', 'fertilizer', 'preserved_food', 'processed_food', 'other'],
    required: true
  },
  image_url: {
    type: String,
    default: ''
  },
  stock_quantity: {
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
  is_available: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

productSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('Product', productSchema);

