import mongoose from 'mongoose';

const deliverySchema = new mongoose.Schema({
  order_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  delivery_person: {
    type: String,
    default: ''
  },
  delivery_vehicle: {
    type: String,
    default: ''
  },
  pickup_time: {
    type: Date,
    default: null
  },
  delivery_time: {
    type: Date,
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered', 'failed'],
    default: 'pending'
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

deliverySchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('Delivery', deliverySchema);

