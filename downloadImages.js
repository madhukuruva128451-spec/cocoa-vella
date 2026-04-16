const fs = require('fs');
const https = require('https');
const path = require('path');

const imagesDir = path.join(__dirname, 'client', 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const imagesToDownload = [
  { name: 'dark-truffle.jpg', url: 'https://fortechocolate.com/wp-content/uploads/2023/07/Truffle-Classic-Dark-750x1000-Portrait-2023-1.jpg' },
  { name: 'hazelnut-praline.jpg', url: 'https://images.unsplash.com/photo-1604514628461-1376378e9f50?q=80&w=800&auto=format&fit=crop' },
  { name: 'caramel-bar.jpg', url: 'https://images.unsplash.com/photo-1511381939415-e440c082305a?q=80&w=800&auto=format&fit=crop' },
  { name: 'gift-box.jpg', url: 'https://images.unsplash.com/photo-1548883354-94cb0ea3b5b3?q=80&w=800&auto=format&fit=crop' },
  { name: 'raspberry-truffle.jpg', url: 'https://images.unsplash.com/photo-1614088656157-190ea3671207?q=80&w=800&auto=format&fit=crop' },
  { name: 'almond-bark.jpg', url: 'https://images.unsplash.com/photo-1599598425947-33002620f4c3?q=80&w=800&auto=format&fit=crop' },
  { name: 'hero-bg.jpg', url: 'https://images.unsplash.com/photo-1549557434-2e6fb12c8b74?q=80&w=1600&auto=format&fit=crop' },
  { name: 'craftsmanship.jpg', url: 'https://images.unsplash.com/photo-1604514628461-1376378e9f50?q=80&w=800&auto=format&fit=crop' }
];

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Handle redirects loop for Unsplash
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error('Status ' + response.statusCode));
      }
      
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
      file.on('error', (err) => {
        fs.unlink(dest, () => reject(err));
      });
    }).on('error', reject);
  });
};

async function run() {
  console.log('Downloading images...');
  for (const img of imagesToDownload) {
    console.log(`Downloading ${img.name}...`);
    await download(img.url, path.join(imagesDir, img.name));
  }
  console.log('All images downloaded locally!');
}

run();
