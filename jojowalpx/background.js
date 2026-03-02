/**
 * Background Service Worker
 * Handles global events, storage, and command processing
 */

// Initialize extension with default settings on install/update
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Set default extension settings
    const defaultSettings = {
      isEnabled: true,
      mode: 'combined', // 'jojo', 'cyberpunk', 'combined'
      opacity: 0.85,
      wallpaper: 'default', // 'default', 'custom'
      particlesEnabled: true,
      borderGlowEnabled: true,
      customWallpaperUrl: null,
      transitionEnabled: true
    };
    
    chrome.storage.sync.set(defaultSettings, () => {
      console.log('[JoJo Theme] Extension installed with default settings');
    });
  }
});

// Listen for keyboard shortcut command
chrome.commands.onCommand.addListener((command) => {
  if (command === 'toggle-theme') {
    toggleTheme();
  }
});

/**
 * Toggle theme on/off via keyboard shortcut
 */
function toggleTheme() {
  chrome.storage.sync.get(['isEnabled'], (result) => {
    const currentState = result.isEnabled || true;
    const newState = !currentState;
    
    chrome.storage.sync.set({ isEnabled: newState }, () => {
      // Notify all tabs about the change
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach((tab) => {
          chrome.tabs.sendMessage(tab.id, {
            type: 'THEME_TOGGLED',
            isEnabled: newState
          }).catch(() => {
            // Ignore errors for tabs that don't have content script
          });
        });
      });
      
      console.log('[JoJo Theme] Theme toggled:', newState);
    });
  });
}

/**
 * Function to apply wallpaper from blob URL in page context
 * This will be injected via chrome.scripting.executeScript() from popup.js
 * Defined here for reference, but actual injection happens from popup.js
 */

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.type) {
    case 'GET_SETTINGS':
      chrome.storage.sync.get(null, (settings) => {
        sendResponse(settings);
      });
      return true; // Keep channel open for async response

    case 'UPDATE_SETTINGS':
      chrome.storage.sync.set(request.settings, () => {
        // Check for storage errors
        if (chrome.runtime.lastError) {
          console.error('[JoJo Theme] Storage error:', chrome.runtime.lastError.message);
          sendResponse({ 
            success: false, 
            error: chrome.runtime.lastError.message 
          });
          return;
        }

        // Notify all tabs about settings change
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach((tab) => {
            chrome.tabs.sendMessage(tab.id, {
              type: 'SETTINGS_UPDATED',
              settings: request.settings
            }).catch(() => {
              // Ignore errors
            });
          });
        });
        sendResponse({ success: true });
      });
      return true;

    case 'NOTIFY_TABS':
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach((tab) => {
          chrome.tabs.sendMessage(tab.id, request).catch(() => {
            // Ignore errors
          });
        });
      });
      sendResponse({ success: true });
      break;
  }
});
