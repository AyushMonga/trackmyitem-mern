const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const Item = require('../models/Item');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Upload images to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'trackmyitem' },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
};

// Create item
router.post('/', auth, upload.array('images', 5), async (req, res) => {
  try {
    const { title, description, category, latitude, longitude, address } = req.body;

    let imageUrls = [];
    if (req.files) {
      for (const file of req.files) {
        const url = await uploadToCloudinary(file.buffer);
        imageUrls.push(url);
      }
    }

    const item = new Item({
      title,
      description,
      category,
      location: {
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
        address,
      },
      images: imageUrls,
      reportedBy: req.user._id,
    });

    await item.save();
    await item.populate('reportedBy', 'name email');
    res.status(201).send(item);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().populate('reportedBy', 'name email').populate('claimedBy', 'name email');
    res.send(items);
  } catch (error) {
    res.status(500).send(error);
  }
});

// Get items near location
router.get('/near', async (req, res) => {
  try {
    const { lng, lat, maxDistance = 10000 } = req.query; // maxDistance in meters
    const items = await Item.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
    }).populate('reportedBy', 'name email').populate('claimedBy', 'name email');
    res.send(items);
  } catch (error) {
    res.status(500).send(error);
  }
});

// Get item by ID
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('reportedBy', 'name email').populate('claimedBy', 'name email');
    if (!item) {
      return res.status(404).send();
    }
    res.send(item);
  } catch (error) {
    res.status(500).send(error);
  }
});

// Update item
router.patch('/:id', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, reportedBy: req.user._id });
    if (!item) {
      return res.status(404).send();
    }

    const updates = Object.keys(req.body);
    const allowedUpdates = ['title', 'description', 'category', 'status'];
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));

    if (!isValidOperation) {
      return res.status(400).send({ error: 'Invalid updates!' });
    }

    updates.forEach(update => item[update] = req.body[update]);
    item.updatedAt = Date.now();
    await item.save();
    await item.populate('reportedBy', 'name email').populate('claimedBy', 'name email');
    res.send(item);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Claim item
router.patch('/:id/claim', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).send();
    }

    if (item.status !== 'found') {
      return res.status(400).send({ error: 'Item is not available for claiming' });
    }

    item.claimedBy = req.user._id;
    item.status = 'claimed';
    item.updatedAt = Date.now();
    await item.save();
    await item.populate('reportedBy', 'name email').populate('claimedBy', 'name email');
    res.send(item);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Delete item
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Item.findOneAndDelete({ _id: req.params.id, reportedBy: req.user._id });
    if (!item) {
      return res.status(404).send();
    }
    res.send(item);
  } catch (error) {
    res.status(500).send(error);
  }
});

module.exports = router;
