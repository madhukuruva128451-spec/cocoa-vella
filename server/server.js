const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const Product = require('./models/Product');
const { sampleProducts } = require('./sampleProducts');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chocolateshop';

mongoose.connect(MONGODB_URI)
.then(async () => {
  console.log('MongoDB connected successfully');
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(sampleProducts);
    console.log('Seeded default products into the database.');
  }
})
.catch((err) => console.error('MongoDB connection error:', err));

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Serve static assets in production
// We check for the existence of the dist folder to avoid errors
const distPath = path.join(__dirname, '../client/dist');
app.use(express.static(distPath));

// Catch-all to serve index.html for SPA
// Using a regex that doesn't conflict with Express 5's path-to-regexp and excludes /api routes
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.resolve(distPath, 'index.html'), (err) => {
    if (err) {
      // If index.html is missing, just send a basic message
      res.status(404).send('Frontend build not found. Please run "npm run build" in the client directory.');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

