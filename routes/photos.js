const express = require('express');
const router = express.Router();
const GeoPhoto = require('../models/GeoPhoto');

// POST /api/photos  – save a new geotagged photo record
router.post('/', async (req, res) => {
  try {
    const { filename, lat, lng, datetime } = req.body;

    if (!filename || lat == null || lng == null || !datetime) {
      return res.status(400).json({ error: 'filename, lat, lng, and datetime are required.' });
    }

    const photo = await GeoPhoto.create({ filename, lat, lng, datetime });
    res.status(201).json({ success: true, data: photo });
  } catch (err) {
    console.error('POST /api/photos error:', err.message);
    res.status(500).json({ error: 'Server error. Could not save record.' });
  }
});

// GET /api/photos  – list recent 50 records (newest first)
router.get('/', async (req, res) => {
  try {
    const photos = await GeoPhoto.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, data: photos });
  } catch (err) {
    console.error('GET /api/photos error:', err.message);
    res.status(500).json({ error: 'Server error. Could not fetch records.' });
  }
});

// DELETE /api/photos/:id  – remove a record
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await GeoPhoto.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Record not found.' });
    res.json({ success: true, message: 'Record deleted.' });
  } catch (err) {
    console.error('DELETE /api/photos error:', err.message);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
