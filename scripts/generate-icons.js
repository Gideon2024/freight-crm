const fs = require('fs');
const path = require('path');

// Simple SVG to PNG conversion approach
// Since we don't have canvas, we'll create SVG icons that browsers can use
// For production, these should be converted to PNG

function createSVGIcon(size) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2563eb;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1d4ed8;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#grad)" rx="${size * 0.1}"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.3}" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">CRM</text>
</svg>`;
}

const publicDir = path.join(__dirname, '..', 'public');

// Create SVG icons (can be used directly, but PNG is preferred)
fs.writeFileSync(path.join(publicDir, 'icon-192x192.svg'), createSVGIcon(192));
fs.writeFileSync(path.join(publicDir, 'icon-512x512.svg'), createSVGIcon(512));

console.log('✅ SVG icons created!');
console.log('📝 Note: For PWA, you need PNG files.');
console.log('💡 Open public/create-icons.html in a browser to generate PNG icons.');
console.log('   Or use an online tool to convert the SVG files to PNG.');


