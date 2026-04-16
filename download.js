const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'client', 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const images = [
  { name: 'truffle.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Chocolate_truffles.jpg/800px-Chocolate_truffles.jpg' },
  { name: 'praline.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Pralines_au_chocolat_-_Chocolate_pralines.jpg/800px-Pralines_au_chocolat_-_Chocolate_pralines.jpg' },
  { name: 'bar.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Chocolate-bar.jpg/800px-Chocolate-bar.jpg' },
  { name: 'box.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Assorted_chocolates.jpg/800px-Assorted_chocolates.jpg' },
  { name: 'fruit.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Chocolate_Truffles_Inside.jpg/800px-Chocolate_Truffles_Inside.jpg' },
  { name: 'bark.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Chocolate_bark_with_almonds.jpg/800px-Chocolate_bark_with_almonds.jpg' },
  { name: 'hero.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Chocolates_at_Leonidas%2C_Brussels.jpg/1600px-Chocolates_at_Leonidas%2C_Brussels.jpg' },
  { name: 'craft.jpg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Making_chocolate.jpg/800px-Making_chocolate.jpg' }
];

async function downloadAll() {
  for (let img of images) {
    console.log('Downloading', img.name);
    try {
      const res = await fetch(img.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
          'Accept': 'image/avif,image/webp,*/*'
        }
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const buffer = await res.arrayBuffer();
      fs.writeFileSync(path.join(imagesDir, img.name), Buffer.from(buffer));
      console.log('Saved', img.name);
    } catch (e) {
      console.error('Failed to download', img.name, e.message);
    }
  }
}

downloadAll();
