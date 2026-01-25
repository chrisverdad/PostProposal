import mongoose from 'mongoose';

const wasteTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image_url: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['fruit', 'vegetable', 'grain', 'other'],
    required: true
  },
  damage_level: {
    type: String,
    enum: ['slight', 'moderate', 'severe'],
    required: true
  }
}, {
  timestamps: true
});

wasteTypeSchema.set('toJSON', {
  transform: function(doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('WasteType', wasteTypeSchema);

