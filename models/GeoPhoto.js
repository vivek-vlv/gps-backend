const mongoose = require('mongoose');

const geoPhotoSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    lat: {
      type: Number,
      required: true,
      min: -90,
      max: 90,
    },
    lng: {
      type: Number,
      required: true,
      min: -180,
      max: 180,
    },
    datetime: {
      type: String, // stored as "YYYY-MM-DDTHH:MM"
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt automatically
  }
);

module.exports = mongoose.model('GeoPhoto', geoPhotoSchema);
