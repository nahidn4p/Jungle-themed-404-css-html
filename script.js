// Interactive effects for the jungle 404 page

(function() {
  'use strict';

  // Get DOM elements
  const scene = document.querySelector('.scene');
  const pupils = document.querySelectorAll('.pupil');
  const torchToggle = document.getElementById('torch-toggle');
  const torchText = document.getElementById('torch-text');
  const torchIcon = document.getElementById('torch-icon');

  // Check if elements exist
  if (!scene) {
    console.warn('Scene element not found');
    return;
  }

  // ============================================
  // PARALLAX EFFECT - Mouse/Touch Movement
  // ============================================
  function handlePointerMove(xRatio, yRatio) {
    const maxTilt = 8;
    const rotateY = (xRatio - 0.5) * maxTilt;
    const rotateX = (0.5 - yRatio) * (maxTilt * 0.6);

    scene.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Eye tracking
    const eyeOffsetX = (xRatio - 0.5) * 6;
    const eyeOffsetY = (yRatio - 0.5) * 4;

    pupils.forEach((pupil) => {
      pupil.style.transform = `translate(${eyeOffsetX}px, ${eyeOffsetY}px)`;
    });
  }

  // Mouse movement
  window.addEventListener('mousemove', (event) => {
    const xRatio = event.clientX / window.innerWidth;
    const yRatio = event.clientY / window.innerHeight;
    handlePointerMove(xRatio, yRatio);
  });

  // Device orientation (mobile)
  if (window.DeviceOrientationEvent) {
    window.addEventListener(
      'deviceorientation',
      (event) => {
        const xRatio = (event.gamma + 45) / 90;
        const yRatio = (event.beta - 20) / 40;
        const clampedX = Math.min(1, Math.max(0, xRatio));
        const clampedY = Math.min(1, Math.max(0, yRatio));
        handlePointerMove(clampedX, clampedY);
      },
      true
    );
  }

  // ============================================
  // TORCH TOGGLE FUNCTIONALITY
  // ============================================
  if (!torchToggle) {
    console.warn('Torch toggle button not found');
    return;
  }

  if (!torchText || !torchIcon) {
    console.warn('Torch text or icon elements not found');
    return;
  }

  // Initialize torch state (off by default)
  let isTorchOn = false;

  function updateTorchButton() {
    if (isTorchOn) {
      torchIcon.textContent = '🌙';
      torchText.textContent = 'Torch off';
    } else {
      torchIcon.textContent = '🔥';
      torchText.textContent = 'Toggle jungle torch';
    }
  }

  // Handle torch toggle click
  torchToggle.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();

    // Toggle state
    isTorchOn = !isTorchOn;

    // Toggle class on body
    if (isTorchOn) {
      document.body.classList.add('torch-mode');
    } else {
      document.body.classList.remove('torch-mode');
    }

    // Update button
    updateTorchButton();

    // Log for debugging
    console.log('Torch mode:', isTorchOn ? 'ON 🔥' : 'OFF 🌙');
  });

  // Initialize button state
  updateTorchButton();

  // ============================================
  // CONSOLE MESSAGE
  // ============================================
  console.log('🌴 Jungle 404 Page Loaded');
  console.log('Move your mouse to see the parallax effect');
  console.log('Click the torch button to toggle fire lighting');

})();
