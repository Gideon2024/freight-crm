# App Icon Instructions

To create the required PWA icons, you need two PNG images:

1. **icon-192x192.png** - 192x192 pixels
2. **icon-512x512.png** - 512x512 pixels

## Quick Options:

### Option 1: Use an Online Tool
1. Go to [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
2. Upload a high-resolution logo/image (at least 512x512)
3. Download the generated icons
4. Place them in the `public` folder

### Option 2: Use Figma/Photoshop
1. Create a square canvas (512x512)
2. Design your app icon
3. Export as PNG at both sizes
4. Place in `public` folder

### Option 3: Use a Simple Text-Based Icon
You can use any image editor to create simple icons with:
- Text: "CRM" or "Freight"
- Background color: #2563eb (blue)
- White text

### Option 4: Use React Icons (Temporary)
For development, you can create a simple SVG and convert it to PNG.

## Icon Requirements:
- Format: PNG
- Sizes: 192x192 and 512x512 pixels
- Background: Should work on both light and dark backgrounds
- Purpose: Should be recognizable at small sizes

## After Creating Icons:
1. Save as `icon-192x192.png` and `icon-512x512.png`
2. Place both files in the `public` folder
3. The PWA will automatically use them

## Testing:
After adding icons, test the PWA:
1. Build the app: `npm run build`
2. Start: `npm start`
3. Open in browser and check "Add to Home Screen" option
4. Verify icons appear correctly


