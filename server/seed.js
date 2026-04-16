const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/chocolateshop';

// Using Base64/SVG Data URIs to ensure images bypass all network blocks
const generateSVG = (title, bgColor) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" style="background-color:${bgColor};"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="48" fill="%23FFFFFF">${title}</text></svg>`;

const sampleProducts = [
  {
    name: 'Classic Dark Truffle',
    description: 'A rich, decadent 70% dark chocolate truffle dusted with premium cocoa powder.',
    price: 290,
    category: 'Truffle',
    image: generateSVG('Dark Truffle', '%232A1B14')
  },
  {
    name: 'Hazelnut Praline',
    description: 'Creamy hazelnut filling encased in smooth milk chocolate.',
    price: 320,
    category: 'Praline',
    image: generateSVG('Hazelnut Praline', '%235C3E26')
  },
  {
    name: 'Sea Salt Caramel Bar',
    description: 'Artisan crafted chocolate bar with ribbons of caramel and a hint of sea salt.',
    price: 650,
    category: 'Bar',
    image: generateSVG('Caramel Bar', '%238B5A2B')
  },
  {
    name: 'Signature Gift Box',
    description: 'An elegant box containing an assortment of our most popular seasonal specialties and truffles.',
    price: 2800,
    category: 'Box',
    image: generateSVG('Gift Box', '%233D2314')
  },
  {
    name: 'Fruit Infusion Truffle',
    description: 'White chocolate shell filled with a tangy fresh fruit ganache.',
    price: 310,
    category: 'Truffle',
    image: generateSVG('Fruit Truffle', '%234A2E35')
  },
  {
    name: 'Vegan Almond Bark',
    description: 'Organic, ethically sourced dark chocolate loaded with roasted almonds.',
    price: 750,
    category: 'Bar',
    image: generateSVG('Almond Bark', '%232E2218')
  }
];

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
