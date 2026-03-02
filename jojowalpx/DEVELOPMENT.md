# 📋 Development Notes & API Reference

## Chrome Extension APIs Used

### chrome.storage
- **Storage API**: Persistent key-value storage
- **Scope**: Synced across devices
- **Usage**: Stores user preferences

```javascript
// Get settings
chrome.storage.sync.get(key, callback)

// Set settings
chrome.storage.sync.set(object, callback)
```

### chrome.runtime
- **Messaging API**: Communication between scripts
- **Lifecycle**: Extension install/update events

```javascript
// Send message
chrome.runtime.sendMessage(message, callback)

// Listen for messages
chrome.runtime.onMessage.addListener(callback)
```

### chrome.tabs
- **Tab API**: Access and modify tabs

```javascript
// Query tabs
chrome.tabs.query(properties, callback)

// Send message to tab
chrome.tabs.sendMessage(tabId, message, callback)
```

### chrome.commands
- **Command API**: Keyboard shortcuts

```javascript
// Listen for commands
chrome.commands.onCommand.addListener(callback)
```

## Content Script Communication

### Message Types

**From Popup to Background**
```javascript
{ type: 'GET_SETTINGS' }
{ type: 'UPDATE_SETTINGS', settings: {...} }
```

**From Background to Content**
```javascript
{ type: 'THEME_TOGGLED', isEnabled: boolean }
{ type: 'SETTINGS_UPDATED', settings: {...} }
```

**From Content to Background**
```javascript
{ type: 'NOTIFY_TABS', /* broadcast */ }
```

## DOM Structure Injected

```html
<div id="jojo-cyberpunk-theme-container">
  <!-- Wallpaper layer -->
  <div class="jojo-wallpaper-layer"></div>
  
  <!-- Gradient overlay -->
  <div class="jojo-gradient-layer"></div>
  
  <!-- Neon glow layer -->
  <div class="jojo-neon-layer"></div>
  
  <!-- Particle canvas -->
  <canvas id="jojo-particles-canvas"></canvas>
</div>

<!-- RGB Border -->
<div id="jojo-border-glow"></div>
```

## Performance Considerations

### Rendering Pipeline
1. **Wallpaper**: Fixed position (no reflow)
2. **Overlays**: Positioned fixed (no reflow)
3. **Canvas**: GPU accelerated
4. **CSS Animations**: Optimized via transform/opacity

### Memory Usage
- Wallpaper: ~5-10MB (cached by browser)
- Particles: ~50KB (30 particle objects)
- Event listeners: Minimal
- Total impact: ~10-15MB per tab

### CPU Usage
- Particle animation: ~2-5% (requestAnimationFrame)
- MutationObserver: <1% (batched)
- CSS animations: GPU accelerated (~0%)
- Total impact: ~5-10% per tab

### Optimization Techniques
- RequestAnimationFrame for animations
- Debounced resize events
- Cached wallpaper URLs
- CSS transforms over position changes
- filter property over box-shadow where possible

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| Brave | 1.20+ | ✅ Full support |
| Opera | 76+ | ✅ Full support |
| Firefox | 109+ | ⚠️ Manifest V3 beta |

## Security Considerations

### CSP (Content Security Policy)
- No inline scripts in extension
- No eval() anywhere
- Styles only via external CSS
- Scripts from manifest only

### Injection Safety
- Sandboxed content script
- No DOM XSS vectors
- File upload validation (type, size)
- Data URL encoding for wallpapers

### Storage Security
- sync API is encrypted in transit
- No sensitive data stored
- User-controlled settings only

## Testing Checklist

### Unit Testing (Manual)
- [ ] Toggle works on/off
- [ ] Mode switching updates visuals
- [ ] Opacity slider transitions smoothly
- [ ] Particles animate continuously
- [ ] Border glow cycles colors

### Integration Testing
- [ ] Settings persist after reload
- [ ] Multiple tabs sync settings
- [ ] Keyboard shortcut toggles theme
- [ ] Custom wallpaper uploads/displays
- [ ] Features toggle independently

### Compatibility Testing
- [ ] Pinterest (lots of images)
- [ ] GitHub (code heavy)
- [ ] YouTube (video heavy)
- [ ] Gmail (form heavy)
- [ ] Facebook (dynamic content)
- [ ] Medium (article heavy)

### Performance Testing
- [ ] 60 FPS without theme
- [ ] 50+ FPS with theme
- [ ] No memory leaks after 1 hour
- [ ] CPU usage <10%
- [ ] Theme loads <500ms

## Future Improvements

### Features
- [ ] Theme presets library
- [ ] Color picker for customization
- [ ] Multiple overlay blending modes
- [ ] Website-specific rules
- [ ] Recording/playback of custom effects

### Performance
- [ ] Worker threads for particle system
- [ ] WebGL for advanced effects
- [ ] Progressive enhancement
- [ ] Lazy loading of assets

### Developer Experience
- [ ] Build system (webpack/rollup)
- [ ] Testing framework (Jest/Mocha)
- [ ] Linting (ESLint)
- [ ] Formatting (Prettier)
- [ ] CI/CD pipeline

### User Experience
- [ ] Theme library browser
- [ ] Community wallpapers
- [ ] Effect intensity slider
- [ ] Preview before applying
- [ ] Undo/Redo history

## Debugging Tips

### Enable Verbose Logging
Edit `content.js` and `background.js`:
```javascript
// Add at top of file
const DEBUG = true;

// Then use:
if (DEBUG) console.log('[JoJo Theme]', message, data);
```

### Inspect Content Script
1. Open DevTools (F12) on webpage
2. Go to Console
3. Content script logs appear here

### Inspect Service Worker
1. Go to chrome://extensions/
2. Click extension Details
3. Click "Service Worker" link for logs
4. Or use chrome://serviceworker-internals/

### Monitor Storage
```javascript
// In Console on any webpage:
chrome.storage.sync.get(null, (items) => {
  console.log('Stored settings:', items);
});
```

### Performance Profiling
1. Open DevTools
2. Performance tab
3. Click Record
4. Interact with extension
5. Stop and analyze

---

**Happy hacking! 🚀**
