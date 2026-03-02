/**
 * Content Script
 * Injects JoJo wallpapers and cyberpunk neon effects into webpages
 */

// Wallpaper URLs - Local images from assets/wallpapers/
const WALLPAPERS = {
  jojo1: chrome.runtime.getURL('assets/wallpapers/download (1).jpg'),
  jojo2: chrome.runtime.getURL('assets/wallpapers/download (2).jpg'),
  jojo3: chrome.runtime.getURL('assets/wallpapers/download (3).jpg'),
  cyberpunk1: chrome.runtime.getURL('assets/wallpapers/download (4).jpg'),
  cyberpunk2: chrome.runtime.getURL('assets/wallpapers/download (5).jpg'),
  cyberpunk3: chrome.runtime.getURL('assets/wallpapers/C4D 高级影像第七期毕设-入围 - 小红书.jpg')
};

// Store current settings and theme elements
let currentSettings = null;
let themeContainer = null;
let particleCanvas = null;
let mutationObserver = null;
let particles = [];
let animationFrameId = null;

/**
 * Initialize theme injection
 */
async function initializeTheme() {
  try {
    // Get current settings
    currentSettings = await getSettings();
    
    if (currentSettings.isEnabled) {
      injectTheme();
      setupMutationObserver();
      startParticleAnimation();
      addBorderGlow();
    }
  } catch (error) {
    console.error('[JoJo Theme] Initialization error:', error);
  }
}

/**
 * Get settings from Chrome storage
 */
function getSettings() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ type: 'GET_SETTINGS' }, (settings) => {
      resolve(settings || getDefaultSettings());
    });
  });
}

/**
 * Get default settings fallback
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
    transitionEnabled: true
  };
}

/**
 * Inject theme into the page
 */
function injectTheme() {
  // Remove existing theme if present
  if (themeContainer && themeContainer.parentNode) {
    themeContainer.parentNode.removeChild(themeContainer);
  }

  // Create main theme container
  themeContainer = document.createElement('div');
  themeContainer.id = 'jojo-cyberpunk-theme-container';
  themeContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 999998;
    pointer-events: none;
    --theme-mode: ${currentSettings.mode};
    --theme-opacity: ${currentSettings.opacity};
  `;

  // Wallpaper layer
  const wallpaperLayer = createWallpaperLayer();
  themeContainer.appendChild(wallpaperLayer);

  // Gradient overlay layer
  const gradientLayer = createGradientLayer();
  themeContainer.appendChild(gradientLayer);

  // Neon glow layer
  const neonLayer = createNeonLayer();
  themeContainer.appendChild(neonLayer);

  // Particle canvas layer
  particleCanvas = document.createElement('canvas');
  particleCanvas.id = 'jojo-particles-canvas';
  particleCanvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 999999;
    pointer-events: none;
  `;
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
  themeContainer.appendChild(particleCanvas);

  document.body.appendChild(themeContainer);

  // Apply transition if enabled
  if (currentSettings.transitionEnabled) {
    wallpaperLayer.style.animation = 'fadeIn 0.6s ease-in-out';
    neonLayer.style.animation = 'fadeIn 0.6s ease-in-out 0.2s both';
  }
}

/**
 * Create wallpaper layer
 */
function createWallpaperLayer() {
  const layer = document.createElement('div');
  layer.className = 'jojo-wallpaper-layer';
  
  // Select wallpaper based on mode and custom settings
  let wallpaperUrl = WALLPAPERS.jojo1;

  if (currentSettings.customWallpaperUrl) {
    wallpaperUrl = currentSettings.customWallpaperUrl;
  } else if (currentSettings.mode === 'cyberpunk') {
    const cyberpunkWallpapers = ['cyberpunk1', 'cyberpunk2', 'cyberpunk3'];
    wallpaperUrl = WALLPAPERS[cyberpunkWallpapers[Math.floor(Math.random() * 3)]];
  } else if (currentSettings.mode === 'jojo') {
    const jojoWallpapers = ['jojo1', 'jojo2', 'jojo3'];
    wallpaperUrl = WALLPAPERS[jojoWallpapers[Math.floor(Math.random() * 3)]];
  } else if (currentSettings.mode === 'combined') {
    const allWallpapers = Object.keys(WALLPAPERS);
    wallpaperUrl = WALLPAPERS[allWallpapers[Math.floor(Math.random() * allWallpapers.length)]];
  }

  // Set CSS styles with explicit opacity instead of CSS variable
  layer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    opacity: ${currentSettings.opacity};
    z-index: 999998;
    transition: opacity 0.3s ease;
  `;

  // Set background image with proper URL encoding and !important flag
  const bgImageUrl = `url(${JSON.stringify(wallpaperUrl)})`;
  layer.style.setProperty('background-image', bgImageUrl, 'important');
  
  // Add error handling for failed image loads
  const img = new Image();
  img.onerror = () => {
    console.warn('[JoJo Theme] Failed to load wallpaper:', wallpaperUrl);
    layer.style.backgroundColor = 'rgba(10, 14, 39, 0.5)'; // Fallback color
  };
  img.src = wallpaperUrl;
  
  // Debug logging
  console.log('[JoJo Theme] Wallpaper injected:', {
    mode: currentSettings.mode,
    url: wallpaperUrl.substring(0, 100) + (wallpaperUrl.length > 100 ? '...' : ''),
    opacity: currentSettings.opacity
  });

  return layer;
}

/**
 * Create animated gradient overlay
 */
function createGradientLayer() {
  const layer = document.createElement('div');
  layer.className = 'jojo-gradient-layer';
  layer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, 
      rgba(255, 0, 255, 0.05) 0%,
      rgba(0, 255, 255, 0.05) 50%,
      rgba(255, 0, 0, 0.03) 100%);
    z-index: 999999;
    animation: gradientShift 8s ease-in-out infinite;
    pointer-events: none;
  `;

  return layer;
}

/**
 * Create neon glow layer
 */
function createNeonLayer() {
  const layer = document.createElement('div');
  layer.className = 'jojo-neon-layer';
  layer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 50% 50%, 
      rgba(0, 255, 255, 0.1) 0%,
      rgba(255, 0, 255, 0.05) 40%,
      transparent 100%);
    z-index: 1000000;
    pointer-events: none;
    filter: blur(20px);
    animation: neonGlow 4s ease-in-out infinite;
  `;

  return layer;
}

/**
 * Add RGB glow border around page
 */
function addBorderGlow() {
  if (!currentSettings.borderGlowEnabled) {
    return;
  }

  const borderGlow = document.createElement('div');
  borderGlow.id = 'jojo-border-glow';
  borderGlow.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border: 2px solid;
    border-image: linear-gradient(90deg, #ff00ff, #00ffff, #ff0055, #ff00ff) 1;
    z-index: 1000001;
    pointer-events: none;
    box-shadow: 
      inset 0 0 10px rgba(255, 0, 255, 0.3),
      inset 0 0 30px rgba(0, 255, 255, 0.2),
      0 0 20px rgba(255, 0, 255, 0.2),
      0 0 40px rgba(0, 255, 255, 0.1);
    animation: RGB-cycle 4s linear infinite;
  `;

  document.body.appendChild(borderGlow);
}

/**
 * Setup mutation observer to reapply theme on DOM changes
 */
function setupMutationObserver() {
  // Stop existing observer
  if (mutationObserver) {
    mutationObserver.disconnect();
  }

  mutationObserver = new MutationObserver((mutations) => {
    // Check if theme container was removed
    if (!document.getElementById('jojo-cyberpunk-theme-container')) {
      console.log('[JoJo Theme] Theme container removed, reinjecting...');
      injectTheme();
    }
  });

  // Observe body for changes
  mutationObserver.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
    attributes: false,
    characterData: false
  });
}

/**
 * Particle system for animated overlay
 */
function startParticleAnimation() {
  if (!currentSettings.particlesEnabled) {
    return;
  }

  if (!particleCanvas) {
    return;
  }

  // Initialize particles
  initializeParticles();

  // Start animation loop
  function animateParticles() {
    const ctx = particleCanvas.getContext('2d');
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    particles.forEach((particle) => {
      // Update particle position
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life -= particle.decay;
      particle.angle += particle.spin;

      // Wrap around edges
      if (particle.x < 0) particle.x = particleCanvas.width;
      if (particle.x > particleCanvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = particleCanvas.height;
      if (particle.y > particleCanvas.height) particle.y = 0;

      // Draw particle
      ctx.save();
      ctx.globalAlpha = particle.life;
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.angle);

      // Draw neon glow
      ctx.fillStyle = particle.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = particle.color;
      ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);

      ctx.restore();

      // Respawn dead particles
      if (particle.life <= 0) {
        particle.x = Math.random() * particleCanvas.width;
        particle.y = Math.random() * particleCanvas.height;
        particle.life = 1;
      }
    });

    animationFrameId = requestAnimationFrame(animateParticles);
  }

  animateParticles();
}

/**
 * Initialize particle array
 */
function initializeParticles() {
  const particleCount = 30;
  const colors = ['#ff00ff', '#00ffff', '#ff0055', '#00ff88'];

  particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 4 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: Math.random(),
      decay: 0.005,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.05
    });
  }
}

/**
 * Inject CSS animations
 */
function injectAnimations() {
  const styleElement = document.createElement('style');
  styleElement.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: var(--theme-opacity);
      }
    }

    @keyframes neonGlow {
      0%, 100% {
        opacity: 0.5;
        filter: blur(20px) brightness(1);
      }
      50% {
        opacity: 0.8;
        filter: blur(15px) brightness(1.2);
      }
    }

    @keyframes gradientShift {
      0%, 100% {
        transform: translate(0, 0);
      }
      25% {
        transform: translate(-50px, -50px);
      }
      50% {
        transform: translate(0, 0);
      }
      75% {
        transform: translate(50px, 50px);
      }
    }

    @keyframes RGB-cycle {
      0% {
        border-image: linear-gradient(90deg, #ff00ff, #00ffff, #ff0055, #ff00ff) 1;
      }
      25% {
        border-image: linear-gradient(90deg, #00ffff, #ff0055, #ff00ff, #00ffff) 1;
      }
      50% {
        border-image: linear-gradient(90deg, #ff0055, #ff00ff, #00ffff, #ff0055) 1;
      }
      75% {
        border-image: linear-gradient(90deg, #ff00ff, #ff0055, #00ffff, #ff00ff) 1;
      }
    }

    /* Ensure theme doesn't block interactions */
    #jojo-cyberpunk-theme-container * {
      pointer-events: none !important;
    }

    body {
      position: relative;
    }
  `;

  document.head.appendChild(styleElement);
}

/**
 * Remove all theme elements
 */
function removeTheme() {
  // Remove theme container
  if (themeContainer && themeContainer.parentNode) {
    themeContainer.parentNode.removeChild(themeContainer);
    themeContainer = null;
  }

  // Remove border glow
  const borderGlow = document.getElementById('jojo-border-glow');
  if (borderGlow && borderGlow.parentNode) {
    borderGlow.parentNode.removeChild(borderGlow);
  }

  // Stop particle animation
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  // Disconnect mutation observer
  if (mutationObserver) {
    mutationObserver.disconnect();
    mutationObserver = null;
  }
}

/**
 * Handle window resize
 */
window.addEventListener('resize', () => {
  if (particleCanvas) {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
  }
});

/**
 * Listen for messages from background script
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.type) {
    case 'THEME_TOGGLED':
      currentSettings.isEnabled = request.isEnabled;
      if (request.isEnabled) {
        injectTheme();
        setupMutationObserver();
        startParticleAnimation();
        addBorderGlow();
      } else {
        removeTheme();
      }
      sendResponse({ success: true });
      break;

    case 'SETTINGS_UPDATED':
      currentSettings = request.settings;
      removeTheme();
      if (currentSettings.isEnabled) {
        injectTheme();
        setupMutationObserver();
        startParticleAnimation();
        addBorderGlow();
      }
      sendResponse({ success: true });
      break;
  }
});

/**
 * Initialize on page load
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    injectAnimations();
    initializeTheme();
  });
} else {
  injectAnimations();
  initializeTheme();
}

// Reinitialize theme when page reloads or becomes visible
window.addEventListener('focus', () => {
  if (!document.getElementById('jojo-cyberpunk-theme-container') && currentSettings?.isEnabled) {
    initializeTheme();
  }
});
