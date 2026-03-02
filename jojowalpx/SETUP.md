# 🚀 Quick Setup Guide

## Installation for Development

### Step 1: Prepare Extension Files
```bash
# The extension is ready in the jojowalpx folder
# Ensure you have these files:
- manifest.json
- background.js
- content.js
- popup.html
- popup.js
- popup.css
- assets/icons/*.svg
```

### Step 2: Open Chrome Extensions Manager
1. Open Chrome browser
2. Type `chrome://extensions/` in the address bar
3. Press Enter

### Step 3: Enable Developer Mode
- Toggle **Developer Mode** switch in the top-right corner
- It should show blue when enabled

### Step 4: Load Unpacked Extension
1. Click the **Load unpacked** button
2. Navigate to the `jojowalpx` folder
3. Select the folder and click "Open"
4. Extension will appear in your extensions list

### Step 5: Test the Extension
1. Click the JoJo Cyberpunk icon in the Chrome toolbar
2. The popup should appear with all controls
3. Toggle the theme ON
4. Visit any website to see the effects
5. Adjust settings in the popup as desired

## Keyboard Shortcut
- **Windows/Linux**: `Ctrl+Shift+T` - Toggle theme on/off
- **Mac**: `Cmd+Shift+T` - Toggle theme on/off

## Troubleshooting

### Extension doesn't appear in toolbar
- Refresh the chrome://extensions/ page
- Unload and reload the extension
- Check for errors in the extension details

### Check Extension Errors
1. Go to `chrome://extensions/`
2. Find "JoJo Cyberpunk Theme Engine"
3. Click **Details**
4. Check the "Errors" section for any issues
5. Open DevTools to inspect console

### Theme not appearing on websites
- Make sure the toggle is ON
- Some websites use CSP (Content Security Policy) that may restrict injection
- Try disabling other extensions that might interfere

### Low Performance
- Disable Particle Effects in the popup
- Reduce Opacity slider
- Disable RGB Border Glow
- Try on a different website

## Development Changes

### To modify popup design:
- Edit `popup.css`
- Changes auto-apply when you reload the extension

### To change wallpapers:
- Edit the `WALLPAPERS` object in `content.js`
- Add new image URLs
- Reload extension to apply

### To add new features:
1. Add permission to `manifest.json` if needed
2. Implement logic in appropriate script
3. Test thoroughly
4. Reload extension

### To test on incognito:
1. Go to `chrome://extensions/`
2. Find the extension
3. Click **Details**
4. Toggle "Allow in Incognito"
5. Open incognito window and test

## Performance Monitoring

### Check Performance Impact
1. Open a website with the theme enabled
2. Open Chrome DevTools (F12)
3. Go to **Performance** tab
4. Record a 5-second session
5. Check frame rate and CPU usage

### Optimization Tips
- Particle count can be reduced in `content.js`
- Animation duration can be increased (4s → 6s)
- Border glow can be disabled for low-end devices

## File Explanation

| File | Purpose |
|------|---------|
| `manifest.json` | Extension configuration and metadata |
| `background.js` | Service worker handling global events |
| `content.js` | Injects theme into webpages |
| `popup.html` | User interface structure |
| `popup.js` | Popup interactivity and logic |
| `popup.css` | Styling with cyberpunk design |
| `README.md` | Full documentation |
| `SETUP.md` | This setup guide |

## Next Steps

1. **Customize Wallpapers** - Replace placeholder URLs in `WALLPAPERS` object
2. **Create Production Icons** - Generate high-quality PNG icons
3. **Test on Various Sites** - Check compatibility across websites
4. **Submit to Chrome Web Store** - When ready for public release

## Getting Help

- Check browser console logs (F12 → Console)
- Review error section in chrome://extensions/
- Read the README.md for detailed documentation
- Check the popup Help button (?) for user guidance

---

**Happy theming! 🌌✨**
