import express from 'express';
import WasteType from '../models/WasteType.js';
import WasteCategory from '../models/WasteCategory.js';
import WasteSubmission from '../models/WasteSubmission.js';
import SourceWasteSubmission from '../models/SourceWasteSubmission.js';
import InventoryItem from '../models/InventoryItem.js';

const router = express.Router();

// Waste Types
router.get('/types', async (req, res) => {
  try {
    const wasteTypes = await WasteType.find({});
    res.json({ success: true, data: wasteTypes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/types', async (req, res) => {
  try {
    const wasteType = await WasteType.create(req.body);
    res.status(201).json({ success: true, data: wasteType });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Waste Categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await WasteCategory.find({});
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/categories', async (req, res) => {
  try {
    const category = await WasteCategory.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/categories/:id', async (req, res) => {
  try {
    const category = await WasteCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/categories/:id', async (req, res) => {
  try {
    await WasteCategory.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Waste Submissions
router.get('/submissions', async (req, res) => {
  try {
    const submissions = await WasteSubmission.find({})
      .populate('user_id', 'full_name email phone address')
      .populate('waste_type_id');
    res.json({ success: true, data: submissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/submissions', async (req, res) => {
  try {
    const submission = await WasteSubmission.create(req.body);
    const populated = await WasteSubmission.findById(submission._id)
      .populate('user_id', 'full_name email phone address')
      .populate('waste_type_id');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/submissions/:id', async (req, res) => {
  try {
    const submission = await WasteSubmission.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('user_id', 'full_name email phone address')
      .populate('waste_type_id');
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }
    res.json({ success: true, data: submission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/submissions/:id', async (req, res) => {
  try {
    await WasteSubmission.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Submission deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Source Waste Submissions
router.get('/source-submissions', async (req, res) => {
  try {
    const submissions = await SourceWasteSubmission.find({})
      .populate('vendor_id', 'full_name email phone address')
      .populate('category_id');
    res.json({ success: true, data: submissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/source-submissions', async (req, res) => {
  try {
    const submission = await SourceWasteSubmission.create(req.body);
    const populated = await SourceWasteSubmission.findById(submission._id)
      .populate('vendor_id', 'full_name email phone address')
      .populate('category_id');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/source-submissions/:id', async (req, res) => {
  try {
    const submission = await SourceWasteSubmission.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('vendor_id', 'full_name email phone address')
      .populate('category_id');
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }
    res.json({ success: true, data: submission });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/source-submissions/:id', async (req, res) => {
  try {
    await SourceWasteSubmission.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Submission deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Inventory Items
router.get('/inventory', async (req, res) => {
  try {
    const items = await InventoryItem.find({})
      .populate('vendor_id', 'full_name email phone address')
      .populate('source_waste_submission_id');
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/inventory', async (req, res) => {
  try {
    const item = await InventoryItem.create(req.body);
    const populated = await InventoryItem.findById(item._id)
      .populate('vendor_id', 'full_name email phone address')
      .populate('source_waste_submission_id');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/inventory/:id', async (req, res) => {
  try {
    const item = await InventoryItem.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('vendor_id', 'full_name email phone address')
      .populate('source_waste_submission_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Inventory item not found' });
    }
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete('/inventory/:id', async (req, res) => {
  try {
    await InventoryItem.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Inventory item deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

