import mongoose from 'mongoose';
import Product from './models/Product.js';
import { sampleProducts } from './sampleProducts.js';

const MONGODB_URI = 'mongodb://127.0.0.1:27017/chocolateshop';

mongoose.connect(MONGODB_URI)
.then(async () => {
  console.log('MongoDB connected for seeding...');
  await Product.deleteMany({});
  console.log('Cleared existing products.');
  
  await Product.insertMany(sampleProducts);
  console.log('Database seeded successfully!');
  
  process.exit();
})
.catch((err) => {
  console.error('Error seeding database:', err);
  process.exit(1);
});

