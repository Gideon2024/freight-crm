const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

// Create a simple blue gradient icon with "CRM" text
async function createIcon(size) {
  // Create SVG with the icon
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#2563eb;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1d4ed8;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#grad)" rx="${size * 0.1}"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.3}" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">CRM</text>
    </svg>
  `;

  // Convert SVG to PNG
  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(publicDir, `icon-${size}x${size}.png`));
  
  console.log(`✅ Created icon-${size}x${size}.png`);
}

async function main() {
  try {
    console.log('🎨 Creating PWA icons...\n');
    await createIcon(192);
    await createIcon(512);
    console.log('\n✨ Done! Icons are ready in the public folder.');
    console.log('📱 Your PWA is now ready with proper icons!');
  } catch (error) {
    console.error('❌ Error creating icons:', error.message);
    console.log('\n💡 Alternative: Use the existing icon-192x192.png and resize it to 512x512');
  }
}

main();

