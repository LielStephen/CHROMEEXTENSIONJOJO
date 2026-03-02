# 🎨 Wallpaper & Asset Resources

## High-Quality Wallpaper URLs

### JoJo-Inspired Anime Wallpapers

These URLs are placeholders. Replace with actual high-quality images from:

**Option 1: Use Unsplash (Free, Open Source)**
```javascript
// Vibrant anime/manga style
const jojoWallpapers = [
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1579546688445-1f3f7ba90f3d?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1578926314433-c6635814c815?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop'
];
```

**Option 2: Use Pexels (Free, High Quality)**
```javascript
const jojoWallpapers = [
  'https://images.pexels.com/photos/1279365/pexels-photo-1279365.jpeg?w=1920&h=1080&fit=crop',
  'https://images.pexels.com/photos/1440404/pexels-photo-1440404.jpeg?w=1920&h=1080&fit=crop'
];
```

### Cyberpunk Neon Wallpapers

**Cyberpunk themed images:**
```javascript
const cyberpunkWallpapers = [
  'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1563089145-599baefbc784?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1614008375890-cb53b6c5f8d5?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1535542636318-b8b67165208d?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1455819812716-d8d93c3e9e74?w=1920&h=1080&fit=crop'
];
```

## Using Licensed Images

### For Personal/Development Use
- Unsplash (completely free)
- Pexels (completely free)
- Pixabay (completely free)
- Pixarific (free)

### For Commercial/Chrome Store Use

**Best Options:**
1. **Unsplash** - Completely free for commercial use
2. **Pexels** - Free for commercial use
3. **Pixabay** - Free for commercial and commercial-like use
4. **Creative Commons** - Check license terms

**Attribution Requirements:**
- Most free sites don't require attribution
- But it's good practice to credit photographers

### Creating Original Content

**Tools for creating wallpapers:**
- Canva (easy, templates)
- Photoshop (professional)
- Krita (free, open source)
- GIMP (free, open source)
- Affinity Designer (affordable, professional)

## Color Palettes

### JoJo-inspired Colors
```css
/* Warm vibrant */
#FF6B9D (JoJo Pink)
#FFC837 (Golden)
#FF1744 (Intense Red)
#FF5722 (Deep Orange)
```

### Cyberpunk Neon Colors
```css
/* Primary Neons */
#00FFFF (Cyan)
#FF00FF (Magenta)
#FF0055 (Hot Pink)
#00FF88 (Lime)

/* Secondary Neons */
#0055FF (Electric Blue)
#FFAA00 (Neon Orange)
#AA00FF (Purple)
```

## Icon Customization

### Option 1: Convert SVG to PNG
```bash
# Using ImageMagick
convert -background none icon128.svg -define icon:auto-resize icon.ico

# Using Inkscape
inkscape icon128.svg -w 128 -h 128 -o icon128.png
```

### Option 2: Use Icon Generator Tools
- Favicon.io
- Realfavicongenerator.net
- Convertio.co (SVG to PNG)

### Option 3: Custom Design Services
- Fiverr
- Upwork
- 99designs
- Behance Hire

## Animation Resources

### CSS Animation Presets

**Glow pulse:**
```css
@keyframes glowPulse {
  0%, 100% { text-shadow: 0 0 10px rgba(0, 255, 255, 0.5); }
  50% { text-shadow: 0 0 20px rgba(0, 255, 255, 1); }
}
```

**Color shift:**
```css
@keyframes colorShift {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}
```

**Gradient flow:**
```css
@keyframes gradientFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

## Video Resources

### Creating Demo Videos

**Recording Tools:**
- OBS Studio (free, professional)
- ScreenFlow (Mac)
- Camtasia (paid but excellent)
- ShareX (free, Windows)

**Editing Tools:**
- DaVinci Resolve (free)
- Adobe Premiere (paid)
- Final Cut Pro (Mac)
- Vegas Pro

**Music/Sound:**
- Epidemic Sound (subscription)
- Artlist (subscription)
- YouTube Audio Library (free)
- Freepik Music (free)

## Design Inspiration

### Benchmarking Extensions
- **Dark Reader** - Popular dark mode extension
- **Stylus** - Custom styles extension
- **uBlock Origin** - Clean UI design
- **Return YouTube Dislike** - Modern popup

## Font Resources

### For Custom Fonts (if needed)
- Google Fonts (free)
- Font Awesome (icons)
- DaFont (decorative fonts)
- MyFonts (premium fonts)

**Recommended Fonts for Cyberpunk:**
- Orbitron (futuristic)
- Space Mono (monospace)
- Audiowide (sci-fi)
- Courier Prime (technical)

## License Resources

### Understanding Licenses
- MIT License: Permissive, most flexible
- GPL: Open source, derivative works must be open
- Apache 2.0: Like MIT but with patent protection
- CC0: Public domain

### License Generators
- Open Source Initiative (OSI)
- choosealicense.com
- tldrlegal.com

## Platform-Specific Resources

### Chrome Web Store
- [Developer Console](https://chrome.google.com/webstore/devconsole)
- [Best Practices](https://developer.chrome.com/docs/extensions/)
- [API Reference](https://developer.chrome.com/docs/extensions/reference/)

### Firefox Add-ons (if expanding)
- [Add-ons Developer Hub](https://addons.mozilla.org/developers/)
- [Manifest V2/V3 Support](https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions)

### Edge Add-ons (if expanding)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons)
- [Windows Store](https://www.microsoft.com/edge/extensions)

## Asset Attribution Template

```markdown
### Assets Used

**Wallpapers:**
- Unsplash contributors (various)
  - Photos are used under Unsplash License
  - https://unsplash.com/license

**Icons:**
- Custom SVG icons designed for this project
- Cyberpunk neon aesthetic

**Colors:**
- JoJo anime color palette
- Modern cyberpunk neon palette

**Animations:**
- Custom CSS animations
- GPU-accelerated for performance
```

---

**Resources curated for maximum quality! 🎨✨**
