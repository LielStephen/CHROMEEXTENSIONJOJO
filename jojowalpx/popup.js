/**
 * Popup Script
 * Handles user interactions and settings management
 */

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const statusText = document.getElementById('statusText');
const opacitySlider = document.getElementById('opacitySlider');
const opacityValue = document.getElementById('opacityValue');
const modeRadios = document.querySelectorAll('input[name="theme-mode"]');
const particlesToggle = document.getElementById('particlesToggle');
const borderGlowToggle = document.getElementById('borderGlowToggle');
const transitionToggle = document.getElementById('transitionToggle');
const wallpaperUpload = document.getElementById('wallpaperUpload');
const wallpaperNote = document.getElementById('wallpaperNote');
const resetButton = document.getElementById('resetButton');
const supportButton = document.getElementById('supportButton');

// Current settings cache
let currentSettings = null;

/**
 * Initialize popup on load
 */
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  setupEventListeners();
});

/**
 * Load and display current settings
 */
function loadSettings() {
  chrome.runtime.sendMessage({ type: 'GET_SETTINGS' }, (settings) => {
    currentSettings = settings || getDefaultSettings();
    displaySettings();
  });
}

/**
 * Get default settings
 */
function getDefaultSettings() {
  return {
    isEnabled: true,
    mode: 'combined',
    opacity: 0.85,
    wallpaper: 'default',
    particlesEnabled: true,
    borderGlowEnabled: true,
    customWallpaperUrl: null,
    transitionEnabled: true,
    wallpaperDisplayMode: 'transition'
  };
}

/**
 * Display settings in UI
 */
function displaySettings() {
  // Update toggle
  themeToggle.checked = currentSettings.isEnabled;
  updateStatusText();

  // Update mode
  const modeRadio = document.querySelector(`input[value="${currentSettings.mode}"]`);
  if (modeRadio) {
    modeRadio.checked = true;
  }

  // Update opacity
  const opacityPercent = Math.round(currentSettings.opacity * 100);
  opacitySlider.value = opacityPercent;
  opacityValue.textContent = `${opacityPercent}%`;

  // Update wallpaper display mode
  const displayMode = currentSettings.wallpaperDisplayMode || 'transition';
  const wallpaperModeRadio = document.querySelector(`input[name="wallpaper-mode"][value="${displayMode}"]`);
  if (wallpaperModeRadio) {
    wallpaperModeRadio.checked = true;
  }

  // Update feature toggles
  particlesToggle.checked = currentSettings.particlesEnabled;
  borderGlowToggle.checked = currentSettings.borderGlowEnabled;
  transitionToggle.checked = currentSettings.transitionEnabled;

  // Update wallpaper note
  if (currentSettings.customWallpaperMetadata) {
    const meta = currentSettings.customWallpaperMetadata;
    wallpaperNote.textContent = `✓ ${meta.filename} (${(meta.size / 1024 / 1024).toFixed(1)}MB)`;
    wallpaperNote.classList.add('active');
  } else {
    wallpaperNote.textContent = 'No custom image selected';
    wallpaperNote.classList.remove('active');
  }
}

/**
 * Update status text based on theme state
 */
function updateStatusText() {
  if (currentSettings.isEnabled) {
    statusText.textContent = '● Active';
    statusText.classList.add('active');
  } else {
    statusText.textContent = '○ Inactive';
    statusText.classList.remove('active');
  }
}

/**
 * Setup event listeners for all controls
 */
function setupEventListeners() {
  // Theme toggle
  themeToggle.addEventListener('change', () => {
    currentSettings.isEnabled = themeToggle.checked;
    saveSettings();
  });

  // Mode selection
  modeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      currentSettings.mode = radio.value;
      saveSettings();
      // Add transition effect
      addPopupNotification('Theme mode updated');
    });
  });

  // Wallpaper display mode (transition vs static)
  const wallpaperModeRadios = document.querySelectorAll('input[name="wallpaper-mode"]');
  wallpaperModeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      currentSettings.wallpaperDisplayMode = radio.value;
      saveSettings();
      const mode = radio.value === 'transition' ? 'Animated' : 'Static';
      addPopupNotification(`Display mode: ${mode}`);
    });
  });

  // Opacity slider
  opacitySlider.addEventListener('input', () => {
    const opacityPercent = parseInt(opacitySlider.value);
    currentSettings.opacity = opacityPercent / 100;
    opacityValue.textContent = `${opacityPercent}%`;
  });

  opacitySlider.addEventListener('change', () => {
    saveSettings();
  });

  // Feature toggles
  particlesToggle.addEventListener('change', () => {
    currentSettings.particlesEnabled = particlesToggle.checked;
    saveSettings();
  });

  borderGlowToggle.addEventListener('change', () => {
    currentSettings.borderGlowEnabled = borderGlowToggle.checked;
    saveSettings();
  });

  transitionToggle.addEventListener('change', () => {
    currentSettings.transitionEnabled = transitionToggle.checked;
    saveSettings();
  });

  // Wallpaper upload
  wallpaperUpload.addEventListener('change', handleWallpaperUpload);

  // Reset button
  resetButton.addEventListener('click', resetToDefaults);

  // Support button
  supportButton.addEventListener('click', showHelp);
}

/**
 * Handle custom wallpaper upload - OPTIMIZED for large files (up to 25MB)
 * Uses blob URLs instead of base64 to avoid storage quota issues
 */
function handleWallpaperUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Validate file type
  if (!file.type.startsWith('image/')) {
    addPopupNotification('Please select an image file', 'error');
    return;
  }

  // Validate file size (max 25MB - no storage overhead with blob URLs)
  const maxSize = 25 * 1024 * 1024; // 25MB
  if (file.size > maxSize) {
    addPopupNotification(`Image too large (max 25MB, got ${(file.size / 1024 / 1024).toFixed(1)}MB)`, 'error');
    return;
  }

  try {
    // Create blob URL - NO base64 conversion, NO storage overhead
    const blobUrl = URL.createObjectURL(file);
    
    // Store only metadata (filename, size) - not the full image
    currentSettings.customWallpaperUrl = blobUrl;
    currentSettings.customWallpaperMetadata = {
      filename: file.name,
      size: file.size,
      type: file.type,
      timestamp: Date.now()
    };

    // Inject wallpaper IMMEDIATELY to active tab (no storage roundtrip)
    injectWallpaperToActiveTab(blobUrl);
    
    wallpaperNote.textContent = `✓ ${file.name} (${(file.size / 1024 / 1024).toFixed(1)}MB)`;
    wallpaperNote.classList.add('active');
    addPopupNotification('Wallpaper applied instantly!');
    
  } catch (error) {
    console.error('[JoJo Theme] Wallpaper error:', error);
    addPopupNotification('Failed to load wallpaper', 'error');
    wallpaperNote.textContent = 'Error loading image';
    wallpaperNote.classList.remove('active');
  }
}

/**
 * Inject wallpaper directly to active tab using blob URL
 * This bypasses storage entirely and applies instantly
 * NOTE: Checks for restricted URLs (chrome://, about:, etc.) before injection
 */
async function injectWallpaperToActiveTab(blobUrl) {
  try {
    // Get active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab) {
      addPopupNotification('No active tab found', 'error');
      return;
    }

    // Check if URL is restricted (Chrome blocks injection on these)
    const tabUrl = tab.url || '';
    const restrictedPrefixes = [
      'chrome://',
      'chrome-extension://',
      'edge://',
      'about:',
      'https://chrome.google.com/webstore'
    ];

    const isRestricted = restrictedPrefixes.some(prefix => tabUrl.startsWith(prefix));
    
    if (isRestricted) {
      addPopupNotification('Cannot apply theme on this page', 'error');
      console.log('[JoJo Theme] Restricted URL, skipping injection:', tabUrl);
      return;
    }

    // Get current settings for context
    const opacity = currentSettings.opacity || 0.85;
    const displayMode = currentSettings.wallpaperDisplayMode || 'transition';
    const useTransition = displayMode === 'transition';

    // Inject wallpaper into active tab via executeScript
    // This runs the applyWallpaperFromBlob function in the page context
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: applyWallpaperFromBlob,
      args: [blobUrl, opacity, useTransition]
    });

    console.log('[JoJo Theme] Wallpaper injected to tab:', tab.id, '(Display mode:', displayMode + ')');
  } catch (error) {
    console.error('[JoJo Theme] Failed to inject wallpaper:', error);
    addPopupNotification('Could not apply to this page', 'error');
  }
}

/**
 * Function to apply wallpaper from blob URL
 * This function will be injected into the page via executeScript
 * It must be defined at top level to be executable
 */
function applyWallpaperFromBlob(blobUrl, opacity, transitionEnabled) {
  // Find or create wallpaper container
  let wallpaperLayer = document.getElementById('jojo-custom-wallpaper-layer');
  
  if (!wallpaperLayer) {
    wallpaperLayer = document.createElement('div');
    wallpaperLayer.id = 'jojo-custom-wallpaper-layer';
    document.body.appendChild(wallpaperLayer);
  }

  // Apply wallpaper with blob URL (NO base64, NO storage)
  wallpaperLayer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(${JSON.stringify(blobUrl)});
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    background-repeat: no-repeat;
    z-index: 999998;
    opacity: ${opacity};
    pointer-events: none;
    ${transitionEnabled ? 'animation: fadeIn 0.6s ease-in-out;' : ''}
  `;

  // Add animation if not already present
  if (!document.getElementById('jojo-wallpaper-animations')) {
    const style = document.createElement('style');
    style.id = 'jojo-wallpaper-animations';
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: ${opacity}; }
      }
    `;
    document.head.appendChild(style);
  }
}

/**
 * Save settings to Chrome storage
 * NOTE: customWallpaperUrl is a blob URL and NOT stored (only metadata stored)
 */
function saveSettings() {
  // Create a copy of settings for storage, excluding the blob URL
  const settingsToStore = { ...currentSettings };
  
  // Blob URLs cannot be stored (they're memory references)
  // Only store metadata if available
  if (currentSettings.customWallpaperMetadata) {
    settingsToStore.customWallpaperMetadata = currentSettings.customWallpaperMetadata;
  }
  // Remove blob URL from storage
  delete settingsToStore.customWallpaperUrl;

  chrome.runtime.sendMessage(
    {
      type: 'UPDATE_SETTINGS',
      settings: settingsToStore
    },
    (response) => {
      if (response && response.error) {
        console.error('[JoJo Theme] Storage error:', response.error);
        addPopupNotification('Failed to save settings', 'error');
        return;
      }

      if (response && response.success) {
        updateStatusText();
      }
    }
  );
}

/**
 * Reset all settings to defaults
 */
function resetToDefaults() {
  if (confirm('Reset all settings to defaults? This cannot be undone.')) {
    const defaultSettings = getDefaultSettings();
    currentSettings = defaultSettings;
    wallpaperUpload.value = '';
    
    // Revoke blob URL if it exists
    if (currentSettings.customWallpaperUrl && currentSettings.customWallpaperUrl.startsWith('blob:')) {
      URL.revokeObjectURL(currentSettings.customWallpaperUrl);
    }
    
    saveSettings();
    addPopupNotification('Settings reset to defaults');
  }
}

/**
 * Show help information
 */
function showHelp() {
  const helpMessage = `
JoJo Cyberpunk Theme Engine - Help

🎨 Theme Modes:
• JoJo Wallpaper: Anime-inspired wallpapers
• Cyberpunk Neon: Futuristic neon effects
• Combined Mode: Mix of both styles

✨ Features:
• Particle Effects: Animated neon particles overlay
• RGB Border Glow: Colorful glowing border
• Smooth Transitions: Fade-in animations

⌨️ Keyboard Shortcut:
Ctrl+Shift+T (Cmd+Shift+T on Mac) to toggle

💡 Tips:
• Lower opacity for better visibility
• Use combined mode for best experience
• Custom wallpapers up to 25MB supported
• Wallpapers apply instantly to current tab

Version 1.1.0 - Optimized for large files
`;

  alert(helpMessage);
}

/**
 * Add temporary notification popup
 */
function addPopupNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `popup-notification ${type}`;
  notification.textContent = message;

  // Create styles if not exists
  if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      .popup-notification {
        position: fixed;
        bottom: 10px;
        right: 10px;
        padding: 12px 16px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        animation: slideIn 0.3s ease;
        z-index: 10000;
        max-width: 200px;
        word-wrap: break-word;
      }

      .popup-notification.success {
        background: linear-gradient(135deg, #00ff88, #00ffaa);
        color: #000;
        box-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
      }

      .popup-notification.error {
        background: linear-gradient(135deg, #ff0055, #ff2288);
        color: #fff;
        box-shadow: 0 0 20px rgba(255, 0, 85, 0.5);
      }

      @keyframes slideIn {
        from {
          transform: translateX(300px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

/**
 * Periodic settings refresh
 */
setInterval(() => {
  loadSettings();
}, 5000); // Refresh every 5 seconds to catch background changes
