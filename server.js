require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const photoRoutes = require('./routes/photos');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/vgps';

/* ─── Middleware ─── */
app.use(cors()); // Allow all for simplicity in deployment, or specify origins
app.use(express.json());

/* ─── Routes ─── */
app.use('/api/photos', photoRoutes);

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, '../client/dist');
  app.use(express.static(clientBuildPath));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(clientBuildPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({ message: 'V GPS Camera API is running 🚀' });
  });
}

/* ─── Connect to MongoDB → then start server ─── */
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`✅ MongoDB connected: ${MONGO_URI}`);
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
.catch((err) => {
  console.error('❌ MongoDB connection failed:');
  console.error(err);
  process.exit(1);
});
