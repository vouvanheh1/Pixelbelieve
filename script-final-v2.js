// Mona Lisa Pixel Activation Effect
function createMonaLisaEffect() {
    const container = document.getElementById('monaLisaContainer');
    const pixelOverlay = document.getElementById('pixelOverlay');
    const gridLines = document.getElementById('gridLines');
    const monaLisaImage = document.getElementById('monaLisaImage');
    
    if (!container || !pixelOverlay || !gridLines || !monaLisaImage) {
        console.log('Missing elements:', { container: !!container, pixelOverlay: !!pixelOverlay, gridLines: !!gridLines, monaLisaImage: !!monaLisaImage });
        return;
    }
    
    console.log('Creating Mona Lisa effect...');
    
    // Clear existing content
    pixelOverlay.innerHTML = '';
    gridLines.innerHTML = '';
    
    // Wait for image to load
    if (!monaLisaImage.complete) {
        console.log('Image not loaded yet, waiting...');
        monaLisaImage.onload = () => createMonaLisaEffect();
        return;
    }
    
    // Get container dimensions
    const containerRect = container.getBoundingClientRect();
    const width = containerRect.width;
    const height = containerRect.height;
    
    console.log('Container dimensions:', { width, height });
    
    // Calculate pixel size (15x12 grid for 180 pixels total - lighter)
    const pixelSize = Math.min(width / 15, height / 12);
    const cols = Math.floor(width / pixelSize);
    const rows = Math.floor(height / pixelSize);
    
    console.log('Grid dimensions:', { cols, rows, pixelSize });
    
    // Create pixel grid
    const pixels = [];
    

    
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // Create visual pixel with color background
            const pixel = document.createElement('div');
            pixel.className = 'pixel';
            pixel.dataset.index = pixels.length;
            pixel.dataset.row = row;
            pixel.dataset.col = col;
            pixel.style.width = pixelSize + 'px';
            pixel.style.height = pixelSize + 'px';
            pixel.style.left = (col * pixelSize) + 'px';
            pixel.style.top = (row * pixelSize) + 'px';
            pixel.style.backgroundImage = 'url(images/mona-lisa.jpeg)';
            pixel.style.backgroundSize = width + 'px ' + height + 'px';
            pixel.style.backgroundPosition = `-${col * pixelSize}px -${row * pixelSize}px`;
            pixel.style.border = '1px solid rgba(255,255,255,0.2)';
            pixelOverlay.appendChild(pixel);
            pixels.push(pixel);
        }
    }
    
    // Create grid lines
    for (let i = 0; i <= cols; i++) {
        const verticalLine = document.createElement('div');
        verticalLine.className = 'grid-line vertical';
        verticalLine.style.left = (i * pixelSize) + 'px';
        gridLines.appendChild(verticalLine);
    }
    
    for (let i = 0; i <= rows; i++) {
        const horizontalLine = document.createElement('div');
        horizontalLine.className = 'grid-line horizontal';
        horizontalLine.style.top = (i * pixelSize) + 'px';
        gridLines.appendChild(horizontalLine);
    }
    
    console.log('Created', pixels.length, 'pixels');
    
    // Start synchronized pixel and counter animation
    startPixelFlash(pixels);
    
    // Pause background animations during pixel animation for better performance
    const backgroundElements = document.querySelectorAll('.gradient-sphere, .glow, .particle');
    backgroundElements.forEach(el => {
        if (el.style.animationPlayState !== 'paused') {
            el.style.animationPlayState = 'paused';
        }
    });
    
    return pixels;
}



// Start synchronized pixel and counter animation
function startPixelFlash(pixels) {
    const counter = document.getElementById('fundingAmount');
    const TOTAL_PIXELS = pixels.length; // Use actual number of pixels
    const TARGET_AMOUNT = 50000;
    const AMOUNT_PER_PIXEL = 300; // $300 per pixel for faster filling
    
    let currentAmount = 0;
    let activatedPixels = 0;
    let availablePixels = [...Array(TOTAL_PIXELS).keys()]; // [0, 1, 2, ..., 499]
    let isAnimating = false;
    
    // Function to calculate how many pixels should be active based on current amount
    function getRequiredPixels(amount) {
        return Math.floor(amount / AMOUNT_PER_PIXEL);
    }
    
    // Function to activate a specific pixel - ultra optimized
    function activatePixel(pixelIndex) {
        const pixel = pixels[pixelIndex];
        
        if (pixel && !pixel.classList.contains('active')) {
            // Direct activation without animation for maximum performance
            pixel.classList.add('active');
        }
    }
    
    // Function to update progress based on amount
    function updateProgress(amount) {
        const requiredPixels = getRequiredPixels(amount);
        
        // Batch pixel activations for better performance
        const pixelsToActivate = Math.min(requiredPixels - activatedPixels, 1); // Activate only 1 pixel per frame for maximum smoothness
        
        for (let i = 0; i < pixelsToActivate && availablePixels.length > 0; i++) {
            // Pick random available pixel
            const randomIndex = Math.floor(Math.random() * availablePixels.length);
            const pixelIndex = availablePixels[randomIndex];
            availablePixels.splice(randomIndex, 1); // Remove from available
            
            activatePixel(pixelIndex);
            activatedPixels++;
            
            // Update counter when pixel activates - synchronized
            if (counter) {
                const synchronizedAmount = activatedPixels * AMOUNT_PER_PIXEL;
                counter.textContent = '$' + Math.floor(synchronizedAmount).toLocaleString();
            }
        }
        
        // Check if we reached the target - only reset when ALL pixels are permanently active
        if (activatedPixels >= TOTAL_PIXELS) {
            console.log('All pixels activated, scheduling reset...');
            // Only schedule reset if not already scheduled
            if (isAnimating) {
                setTimeout(resetCycle, 4000); // Show completed state for 4 seconds
            }
        }
    }
    
    function resetCycle() {
        console.log('Resetting cycle...');
        
        // Prevent multiple resets
        if (isAnimating === false) {
            console.log('Reset already in progress, skipping...');
            return;
        }
        
        // Reset all pixels to black and white - ultra optimized
        pixels.forEach(pixel => {
            pixel.classList.remove('active');
        });
        
        // Reset variables
        currentAmount = 0;
        activatedPixels = 0;
        availablePixels = [...Array(TOTAL_PIXELS).keys()];
        isAnimating = false; // Allow new cycle to start
        
        if (counter) {
            counter.textContent = '$0';
        }
        
        // Start new cycle after a short delay
        setTimeout(() => {
            startProgressSimulation();
        }, 2000); // Increased delay to 2 seconds for better visibility
    }
    
    // Simulate progress (this would be replaced with real donation data)
    function startProgressSimulation() {
        if (isAnimating) return;
        isAnimating = true;
        
        console.log('Starting progress simulation...');
        
        const simulateProgress = () => {
            if (currentAmount < TARGET_AMOUNT && activatedPixels < TOTAL_PIXELS) {
                // Simulate donations coming in - optimized
                currentAmount += Math.random() * 60 + 20; // Faster donations $20-$80 for better speed
                if (currentAmount > TARGET_AMOUNT) currentAmount = TARGET_AMOUNT;
                
                updateProgress(currentAmount);
                
                // Schedule next update - faster for better animation
                setTimeout(simulateProgress, 50); // Update every 50ms for faster progress
            } else if (activatedPixels >= TOTAL_PIXELS) {
                // All pixels are active, wait for reset cycle
                console.log('All pixels active, waiting for reset...');
                setTimeout(simulateProgress, 500); // Check less frequently
            } else {
                // Target reached but pixels not all active, continue
                setTimeout(simulateProgress, 100);
            }
        };
        
        simulateProgress();
    }
    
    // Start the cycle
    startProgressSimulation();
}

// Get color from image at specific position
function getPixelColor(image, x, y, pixelSize, cols) {
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size to match image
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        
        // Draw image on canvas
        ctx.drawImage(image, 0, 0);
        
        // Calculate position in original image
        const rows = Math.ceil((cols * pixelSize * image.naturalHeight) / (cols * pixelSize * image.naturalWidth));
        const scaleX = image.naturalWidth / (cols * pixelSize);
        const scaleY = image.naturalHeight / (rows * pixelSize);
        
        const pixelX = Math.floor(x * pixelSize * scaleX + pixelSize * scaleX / 2);
        const pixelY = Math.floor(y * pixelSize * scaleY + pixelSize * scaleY / 2);
        
        // Ensure coordinates are within bounds
        const clampedX = Math.max(0, Math.min(pixelX, image.naturalWidth - 1));
        const clampedY = Math.max(0, Math.min(pixelY, image.naturalHeight - 1));
        
        // Get pixel data
        const pixelData = ctx.getImageData(clampedX, clampedY, 1, 1).data;
        
        return `rgb(${pixelData[0]}, ${pixelData[1]}, ${pixelData[2]})`;
    } catch (error) {
        console.log('Error getting pixel color:', error);
        // Fallback to predefined colors based on position
        const colors = [
            '#D4A574', '#A0522D', '#8B4513', '#654321',
            '#CD853F', '#B8860B', '#F4D03F', '#D68910'
        ];
        return colors[(x + y) % colors.length];
    }
}

// Alternative color function that works without CORS issues
function getMonaLisaColor(x, y, cols, rows) {
    // Define color zones for Mona Lisa
    const faceColors = ['#D4A574', '#A0522D', '#CD853F', '#F4D03F'];
    const hairColors = ['#8B4513', '#654321', '#A0522D', '#8B4513'];
    const dressColors = ['#2E8B57', '#228B22', '#3CB371', '#228B22'];
    const backgroundColors = ['#8B4513', '#A0522D', '#CD853F', '#B8860B'];
    
    // Calculate zones
    const faceZone = {
        startX: Math.floor(cols * 0.25),
        endX: Math.floor(cols * 0.75),
        startY: Math.floor(rows * 0.25),
        endY: Math.floor(rows * 0.65)
    };
    
    const hairZone = {
        startX: Math.floor(cols * 0.2),
        endX: Math.floor(cols * 0.8),
        startY: Math.floor(rows * 0.1),
        endY: Math.floor(rows * 0.35)
    };
    
    const dressZone = {
        startX: Math.floor(cols * 0.15),
        endX: Math.floor(cols * 0.85),
        startY: Math.floor(rows * 0.6),
        endY: Math.floor(rows * 0.9)
    };
    
    // Determine which zone the pixel is in
    if (x >= faceZone.startX && x <= faceZone.endX && 
        y >= faceZone.startY && y <= faceZone.endY) {
        return faceColors[(x + y) % faceColors.length];
    } else if (x >= hairZone.startX && x <= hairZone.endX && 
               y >= hairZone.startY && y <= hairZone.endY) {
        return hairColors[(x + y) % hairColors.length];
    } else if (x >= dressZone.startX && x <= dressZone.endX && 
               y >= dressZone.startY && y <= dressZone.endY) {
        return dressColors[(x + y) % dressColors.length];
    } else {
        return backgroundColors[(x + y) % backgroundColors.length];
    }
}

// Activate pixels randomly to reveal Mona Lisa
function activatePixels(pixels, totalPixels, monaLisaImage, pixelSize, cols) {
    console.log('Starting pixel activation with:', { totalPixels, maxActivated: Math.floor(totalPixels * 0.35), cols });
    
    let activatedCount = 0;
    const maxActivated = Math.floor(totalPixels * 0.35); // Activate 35% of pixels
    
    // Simple activation like in test version
    const interval = setInterval(() => {
        if (activatedCount >= maxActivated) {
            clearInterval(interval);
            return;
        }
        
        // Find inactive pixels
        const inactivePixels = pixels.filter(p => !p.classList.contains('active'));
        
        if (inactivePixels.length === 0) {
            clearInterval(interval);
            return;
        }
        
        const randomPixel = inactivePixels[Math.floor(Math.random() * inactivePixels.length)];
        
        // Get pixel position
        const pixelIndex = parseInt(randomPixel.dataset.index);
        const row = Math.floor(pixelIndex / cols);
        const col = pixelIndex % cols;
        
        // Activate the pixel
        randomPixel.classList.add('active');
        
        // Debug info
        console.log(`Pixel at (${col}, ${row}) activated`);
        
        activatedCount++;
    }, 200); // Activate every 200ms like in test
}

// Simple Pixel Map Generation (for other sections)
function createPixelMap(containerId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const width = options.width || 20;
    const height = options.height || 20;
    const pixelSize = options.pixelSize || 15;
    const colors = options.colors || ['#3b82f6', '#1d4ed8', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    
    container.style.display = 'grid';
    container.style.gridTemplateColumns = `repeat(${width}, ${pixelSize}px)`;
    container.style.gridTemplateRows = `repeat(${height}, ${pixelSize}px)`;
    container.style.gap = '1px';
    container.style.padding = '10px';
    
    const pixels = [];
    
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const pixel = document.createElement('div');
            pixel.style.width = `${pixelSize}px`;
            pixel.style.height = `${pixelSize}px`;
            pixel.style.backgroundColor = '#1f2937';
            pixel.style.borderRadius = '2px';
            pixel.style.transition = 'all 0.3s ease';
            pixel.style.cursor = 'pointer';
            
            // Add hover effect
            pixel.addEventListener('mouseenter', () => {
                if (pixel.style.backgroundColor === '#1f2937') {
                    pixel.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    pixel.style.transform = 'scale(1.1)';
                }
            });
            
            pixel.addEventListener('mouseleave', () => {
                if (pixel.style.backgroundColor !== '#1f2937') {
                    pixel.style.transform = 'scale(1)';
                }
            });
            
            container.appendChild(pixel);
            pixels.push(pixel);
        }
    }
    
    // Start automatic animation
    animatePixels(pixels, colors);
    
    return pixels;
}

// Animate pixels automatically
function animatePixels(pixels, colors) {
    const animate = () => {
        // Animate 3-5 random pixels
        const numToAnimate = Math.floor(Math.random() * 3) + 3;
        
        for (let i = 0; i < numToAnimate; i++) {
            const randomPixel = pixels[Math.floor(Math.random() * pixels.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            setTimeout(() => {
                randomPixel.style.backgroundColor = color;
                randomPixel.style.transform = 'scale(1.2)';
                
                setTimeout(() => {
                    randomPixel.style.transform = 'scale(1)';
                }, 300);
            }, i * 200);
        }
    };
    
    // Start animation after 1 second
    setTimeout(animate, 1000);
    
    // Continue animation every 2-4 seconds
    setInterval(animate, Math.random() * 2000 + 2000);
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.cta-button, .header-cta');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('PixelStarter initialized');
    
    // Create floating particles
    createParticles();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Add ripple effects
    addRippleEffect();
    
    // Create Mona Lisa effect
    try {
        if (document.getElementById('monaLisaContainer')) {
            createMonaLisaEffect();
        }
    } catch (error) {
        console.log('Mona Lisa effect not created:', error);
    }
    
    // Create pixel maps if containers exist
    try {
        
        if (document.getElementById('story1PixelMap')) {
            createPixelMap('story1PixelMap', {
                width: 15,
                height: 15,
                pixelSize: 12
            });
        }
        
        if (document.getElementById('story2PixelMap')) {
            createPixelMap('story2PixelMap', {
                width: 15,
                height: 15,
                pixelSize: 12
            });
        }
        
        if (document.getElementById('story3PixelMap')) {
            createPixelMap('story3PixelMap', {
                width: 15,
                height: 15,
                pixelSize: 12
            });
        }
    } catch (error) {
        console.log('Pixel maps not created:', error);
    }
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.step, .feature, .funding-feature, .story');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
    
    console.log('PixelStarter setup complete');
    
    // Initialize pixel bridge animations
    initPixelBridge();
    
    // Initialize features animations
    initFeaturesHeadline();
    initOrbitalSystem();
    initFeaturesSection(); // Initialize the new features section logic
}); 

// Initialize Pixel Bridge animations
function initPixelBridge() {
    const bridgePixels = document.querySelectorAll('.bridge-pixel');
    const flowSteps = document.querySelectorAll('.flow-step');
    
    if (bridgePixels.length === 0 || flowSteps.length === 0) {
        console.log('Pixel bridge elements not found');
        return;
    }
    
    console.log('Initializing pixel bridge with', bridgePixels.length, 'pixels and', flowSteps.length, 'steps');
    
    // Create intersection observer for flow steps
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const step = entry.target.getAttribute('data-step');
                const bridgePixel = document.querySelector(`.bridge-pixel[data-step="${step}"]`);
                
                if (bridgePixel) {
                    // Activate bridge pixel
                    bridgePixel.classList.add('active');
                    
                    // Deactivate after animation
                    setTimeout(() => {
                        bridgePixel.classList.remove('active');
                    }, 2000);
                }
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '-50px'
    });
    
    // Observe all flow steps
    flowSteps.forEach(step => {
        observer.observe(step);
    });
    
    // Add hover effects to bridge pixels
    bridgePixels.forEach(pixel => {
        pixel.addEventListener('mouseenter', () => {
            pixel.classList.add('active');
        });
        
        pixel.addEventListener('mouseleave', () => {
            pixel.classList.remove('active');
        });
    });
}

// Enhanced Orbital Features with side panels
function initFeaturesSection() {
    const featureCapsules = document.querySelectorAll('.feature-capsule');
    const infoPanels = document.querySelectorAll('.info-panel');
    const orbitalContainer = document.querySelector('.orbital-container');
    
    featureCapsules.forEach(capsule => {
        const featureNumber = capsule.closest('.feature-orbit').getAttribute('data-feature');
        
        // Add hover effects for visual feedback
        capsule.addEventListener('mouseenter', function() {
            addCapsuleHoverEffect(this);
            showInfoPanel(featureNumber);
            pauseOrbitalAnimation();
        });
        
        capsule.addEventListener('mouseleave', function() {
            removeCapsuleHoverEffect(this);
            // Don't hide panel on mouse leave - keep it visible
            resumeOrbitalAnimation();
        });
        
        // Add click effect for mobile
        capsule.addEventListener('click', function() {
            addCapsuleClickEffect(this);
            toggleInfoPanel(featureNumber);
        });
    });
    
    // Add 3D tilt effect on orbital container
    if (orbitalContainer) {
        orbitalContainer.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        orbitalContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }
    
    // Show first panel by default
    setTimeout(() => {
        showInfoPanel('1');
    }, 2000);
}

// Pause orbital animation
function pauseOrbitalAnimation() {
    const featureOrbits = document.querySelectorAll('.feature-orbit');
    featureOrbits.forEach(orbit => {
        orbit.style.animationPlayState = 'paused';
    });
}

// Resume orbital animation
function resumeOrbitalAnimation() {
    const featureOrbits = document.querySelectorAll('.feature-orbit');
    featureOrbits.forEach(orbit => {
        orbit.style.animationPlayState = 'running';
    });
}

// Show info panel
function showInfoPanel(featureNumber) {
    // Hide all panels first
    const allPanels = document.querySelectorAll('.info-panel');
    allPanels.forEach(panel => {
        panel.classList.remove('active');
    });
    
    // Show the specific panel for this feature
    const panel = document.querySelector(`.info-panel[data-feature="${featureNumber}"]`);
    if (panel) {
        panel.classList.add('active');
    } else {
        // Fallback to universal panel if specific panel doesn't exist
        const universalPanel = document.querySelector(`.info-panel[data-feature="universal"]`);
        if (universalPanel) {
            universalPanel.classList.add('active');
        }
    }
}

// Hide info panel
function hideInfoPanel(featureNumber) {
    const panel = document.querySelector(`.info-panel[data-feature="${featureNumber}"]`);
    if (panel) {
        panel.classList.remove('active');
    }
}

// Toggle info panel for mobile
function toggleInfoPanel(featureNumber) {
    const panel = document.querySelector(`.info-panel[data-feature="universal"]`);
    
    if (panel) {
        const isActive = panel.classList.contains('active');
        
        // Toggle universal panel
        if (!isActive) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('active');
    }
}
}



// Add hover effect to capsules
function addCapsuleHoverEffect(capsule) {
    // Add pixel burst effect
    createPixelBurst(capsule);
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.top = '50%';
    ripple.style.left = '50%';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.background = 'rgba(130, 46, 46, 0.2)';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.transition = 'all 0.4s ease-out';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1';
    
    capsule.appendChild(ripple);
    
    setTimeout(() => {
        ripple.style.width = '200px';
        ripple.style.height = '200px';
        ripple.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
        if (capsule.contains(ripple)) {
            capsule.removeChild(ripple);
        }
    }, 400);
}

// Remove hover effect
function removeCapsuleHoverEffect(capsule) {
    // Reset any hover states if needed
}

// Add click effect for mobile
function addCapsuleClickEffect(capsule) {
    // Add click feedback
    capsule.style.transform = 'translate(-50%, -50%) scale(0.95)';
    setTimeout(() => {
        capsule.style.transform = 'translate(-50%, -50%) scale(1.1)';
    }, 150);
}

// Enhanced Features headline animation
function initFeaturesHeadline() {
    const headlineText = document.getElementById('headlineText');
    const headlineGlitch = document.getElementById('headlineGlitch');
    const headlineReveal = document.getElementById('headlineReveal');
    
    if (!headlineText) return;
    
    // Start with first headline
    headlineText.classList.add('active');
    
    // After 3 seconds, show glitch with enhanced effect
    setTimeout(() => {
        headlineText.classList.remove('active');
        headlineGlitch.classList.add('active');
        
        // Add glitch sound effect simulation
        addGlitchEffect(headlineGlitch);
    }, 3000);
    
    // After 2 more seconds, show final reveal
    setTimeout(() => {
        headlineGlitch.classList.remove('active');
        headlineReveal.classList.add('active');
        
        // Add reveal effect
        addRevealEffect(headlineReveal);
    }, 5000);
}

// Add glitch effect to headline
function addGlitchEffect(element) {
    let glitchCount = 0;
    const maxGlitches = 8;
    
    const glitchInterval = setInterval(() => {
        if (glitchCount >= maxGlitches) {
            clearInterval(glitchInterval);
            return;
        }
        
        // Random glitch effect
        element.style.transform = `translateY(${Math.random() * 4 - 2}px) translateX(${Math.random() * 4 - 2}px)`;
        element.style.textShadow = `
            ${Math.random() * 4 - 2}px 0 var(--accent-secondary),
            ${Math.random() * 4 - 2}px 0 var(--accent-tertiary),
            0 0 30px var(--accent-color)
        `;
        
        setTimeout(() => {
            element.style.transform = '';
            element.style.textShadow = '';
        }, 100);
        
        glitchCount++;
    }, 200);
}

// Add reveal effect to final headline
function addRevealEffect(element) {
    // Add particle burst effect
    createParticleBurst(element);
    
    // Add subtle floating animation
    element.style.animation = 'revealPulse 3s ease-in-out infinite';
}

// Create particle burst effect
function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'var(--accent-secondary)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(particle);
        
        // Animate particle
        setTimeout(() => {
            const angle = (i / 12) * Math.PI * 2;
            const distance = 100 + Math.random() * 50;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = '0';
            particle.style.transform = 'scale(0)';
        }, 50);
        
        // Remove particle after animation
        setTimeout(() => {
            document.body.removeChild(particle);
        }, 1100);
    }
}

// Close mobile modal function
function closeMobileModal(button) {
    const content = button.parentElement;
    content.style.opacity = '0';
    content.style.visibility = 'hidden';
    content.style.transform = 'translate(-50%, -50%) scale(0.8)';
}

// Enhanced Orbital system interactions
function initOrbitalSystem() {
    const capsules = document.querySelectorAll('.feature-capsule');
    const orbitalContainer = document.querySelector('.orbital-container');
    
    // Add 3D tilt effect on mouse move
    if (orbitalContainer && window.innerWidth > 768) {
        orbitalContainer.addEventListener('mousemove', (e) => {
            const rect = orbitalContainer.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;
            
            const rotateX = (mouseY / (rect.height / 2)) * -10;
            const rotateY = (mouseX / (rect.width / 2)) * 10;
            
            orbitalContainer.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        orbitalContainer.addEventListener('mouseleave', () => {
            orbitalContainer.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }
    
    capsules.forEach((capsule, index) => {
        // Add click handler for mobile
        capsule.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();
                
                // On mobile, show content as modal
                const content = this.querySelector('.capsule-content');
                const allContents = document.querySelectorAll('.capsule-content');
                
                // Hide all other contents
                allContents.forEach(c => {
                    if (c !== content) {
                        c.style.opacity = '0';
                        c.style.visibility = 'hidden';
                    }
                });
                
                // Toggle current content
                if (content.style.opacity === '1') {
                    content.style.opacity = '0';
                    content.style.visibility = 'hidden';
                } else {
                    content.style.opacity = '1';
                    content.style.visibility = 'visible';
                    
                    // Add entrance animation
                    content.style.transform = 'translate(-50%, -50%) scale(0.8)';
                    setTimeout(() => {
                        content.style.transform = 'translate(-50%, -50%) scale(1)';
                    }, 50);
                }
            }
        });
        
        // Enhanced hover effects for desktop
        capsule.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                // Add hover sound effect simulation
                addHoverEffect(this);
                
                // Enhance icon animation
                const icon = this.querySelector('.capsule-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.3) rotate(15deg)';
                }
                
                // Add pixel burst effect
                createPixelBurst(this);
            }
        });
        
        capsule.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                const icon = this.querySelector('.capsule-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            }
        });
        
        // Add touch support for mobile
        capsule.addEventListener('touchstart', function(e) {
            if (window.innerWidth <= 768) {
                this.style.transform = 'scale(0.95)';
            }
        });
        
        capsule.addEventListener('touchend', function(e) {
            if (window.innerWidth <= 768) {
                this.style.transform = 'scale(1)';
            }
        });
    });
    
    // Add scroll-triggered animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            } else {
                entry.target.style.animationPlayState = 'paused';
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-50px'
    });
    
    capsules.forEach(capsule => {
        observer.observe(capsule);
    });
}

// Add hover effect with sound simulation
function addHoverEffect(capsule) {
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.top = '50%';
    ripple.style.left = '50%';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.background = 'rgba(130, 46, 46, 0.3)';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.transition = 'all 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1';
    
    capsule.appendChild(ripple);
    
    setTimeout(() => {
        ripple.style.width = '200px';
        ripple.style.height = '200px';
        ripple.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
        if (capsule.contains(ripple)) {
            capsule.removeChild(ripple);
        }
    }, 600);
}

// Create pixel burst effect
function createPixelBurst(capsule) {
    const rect = capsule.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const pixel = document.createElement('div');
        pixel.style.position = 'fixed';
        pixel.style.left = centerX + 'px';
        pixel.style.top = centerY + 'px';
        pixel.style.width = '3px';
        pixel.style.height = '3px';
        pixel.style.background = 'var(--accent-secondary)';
        pixel.style.borderRadius = '1px';
        pixel.style.pointerEvents = 'none';
        pixel.style.zIndex = '9998';
        pixel.style.transition = 'all 0.8s ease-out';
        
        document.body.appendChild(pixel);
        
        // Animate pixel
        setTimeout(() => {
            const angle = (i / 8) * Math.PI * 2;
            const distance = 60 + Math.random() * 40;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            pixel.style.left = x + 'px';
            pixel.style.top = y + 'px';
            pixel.style.opacity = '0';
            pixel.style.transform = 'scale(0)';
        }, 50);
        
        // Remove pixel after animation
        setTimeout(() => {
            if (document.body.contains(pixel)) {
                document.body.removeChild(pixel);
            }
        }, 850);
    }
}

// Initialize Real Stories
function initRealStories() {
    console.log('🔍 initRealStories called');
    
    // Wait a bit for Safari to fully load
    setTimeout(() => {
        const storyCards = document.querySelectorAll('.story-card');
        console.log(`Found ${storyCards.length} story cards`);
        
        if (storyCards.length === 0) {
            console.log('❌ No story cards found, retrying...');
            setTimeout(initRealStories, 1000);
            return;
        }
        
        storyCards.forEach((card, index) => {
            console.log(`Processing story ${index + 1}`);
            
            const pixelOverlay = card.querySelector('.pixel-overlay-story');
            const gridLines = card.querySelector('.grid-lines-story');
            const image = card.querySelector('.story-image');
            
            console.log(`Story ${index + 1} elements:`, {
                pixelOverlay: !!pixelOverlay,
                gridLines: !!gridLines,
                image: !!image
            });
            
            if (!pixelOverlay || !gridLines || !image) {
                console.log(`❌ Missing elements for story ${index + 1}, skipping`);
                return;
            }
            
            // Force create grid immediately
            console.log(`✅ Creating grid for story ${index + 1}`);
            createStoryPixelGrid(pixelOverlay, gridLines, image, index);
            
            // Start the story animation cycle with delay
            setTimeout(() => {
                console.log(`🚀 Starting animation for story ${index + 1}`);
                startStoryAnimationCycle(card, index);
            }, 2000);
        });
    }, 500);
}

// Create pixel grid for story cards
function createStoryPixelGrid(pixelOverlay, gridLines, image, storyIndex) {
    console.log(`🔧 Creating pixel grid for story ${storyIndex + 1}`);
    
    const container = pixelOverlay.parentElement;
    const width = container.offsetWidth;
    const height = container.offsetHeight;
    
    console.log(`Container dimensions: ${width}x${height}`);
    
    // Use default dimensions if container is not ready
    const finalWidth = width || 200;
    const finalHeight = height || 150;
    
    console.log(`Using dimensions: ${finalWidth}x${finalHeight}`);
    
    // Smaller grid for story cards (15x10 = 150 pixels)
    const pixelSize = Math.min(width / 15, height / 10);
    const cols = Math.floor(width / pixelSize);
    const rows = Math.floor(height / pixelSize);
    
    // Clear existing content
    pixelOverlay.innerHTML = '';
    gridLines.innerHTML = '';
    
    // Create pixels with black and white image initially (like Mona Lisa)
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const pixel = document.createElement('div');
            pixel.className = 'pixel';
            pixel.style.width = pixelSize + 'px';
            pixel.style.height = pixelSize + 'px';
            pixel.style.left = (col * pixelSize) + 'px';
            pixel.style.top = (row * pixelSize) + 'px';
            
            // Start with black and white image (inactive state)
            pixel.style.backgroundImage = 'url(images/mona-lisa.jpeg)';
            pixel.style.backgroundSize = width + 'px ' + height + 'px';
            pixel.style.backgroundPosition = `-${col * pixelSize}px -${row * pixelSize}px`;
            
            pixel.style.opacity = '1';
            pixel.style.filter = 'grayscale(100%)';
            pixel.style.transition = 'opacity 0.3s ease, filter 0.3s ease, transform 0.15s ease';
            pixelOverlay.appendChild(pixel);
        }
    }
    
    // Create grid lines
    for (let i = 0; i <= cols; i++) {
        const verticalLine = document.createElement('div');
        verticalLine.className = 'grid-line vertical';
        verticalLine.style.left = (i * pixelSize) + 'px';
        gridLines.appendChild(verticalLine);
    }
    
    for (let i = 0; i <= rows; i++) {
        const horizontalLine = document.createElement('div');
        horizontalLine.className = 'grid-line horizontal';
        horizontalLine.style.top = (i * pixelSize) + 'px';
        gridLines.appendChild(horizontalLine);
    }
}

// Story animation cycle system
function startStoryAnimationCycle(card, storyIndex) {
    console.log(`🎬 Starting animation cycle for story ${storyIndex + 1}`);
    
    const pixels = card.querySelectorAll('.pixel');
    const progressFill = card.querySelector('.progress-fill');
    const progressText = card.querySelector('.progress-text');
    
    console.log(`Story ${storyIndex + 1} elements:`, {
        pixels: pixels.length,
        progressFill: !!progressFill,
        progressText: !!progressText
    });
    
    if (!pixels.length || !progressFill || !progressText) {
        console.log(`❌ Missing elements for story ${storyIndex + 1}, cannot start animation`);
        return;
    }
    
    // Get story data
    const progressWidth = progressFill.style.width;
    const progressPercent = parseInt(progressWidth) / 100;
    
    // Story state variables
    let currentAmount = 0;
    let activatedPixels = 0;
    let isAnimating = false;
    
    // Get target amount from progress text (e.g., "$3,200 / $9,000" -> 9000)
    const progressTextMatch = progressText.textContent.match(/\$([\d,]+)\s*\/\s*\$([\d,]+)/);
    const targetAmount = progressTextMatch ? parseInt(progressTextMatch[2].replace(/,/g, '')) : 1000;
    
    // Calculate pixels like Mona Lisa ($100 per pixel)
    const totalPixels = pixels.length;
    const amountPerPixel = 100; // $100 per pixel like Mona Lisa
    const maxActivePixels = totalPixels; // All pixels should be active when target is reached
    
    // Available pixels for random activation
    let availablePixels = [...Array(totalPixels).keys()];
    
    function resetStoryCycle() {
        // Reset all pixels to black and white (inactive state)
        pixels.forEach((pixel, index) => {
            pixel.style.opacity = '1';
            pixel.style.filter = 'grayscale(100%)';
            
            // Use the correct image for each story
            const imageSrc = card.querySelector('.story-image').src;
            pixel.style.backgroundImage = `url(${imageSrc})`;
            pixel.style.backgroundSize = pixel.parentElement.offsetWidth + 'px ' + pixel.parentElement.offsetHeight + 'px';
            pixel.style.backgroundPosition = `-${(index % 15) * (pixel.parentElement.offsetWidth / 15)}px -${Math.floor(index / 15) * (pixel.parentElement.offsetHeight / 10)}px`;
            pixel.style.transform = 'scale(1)';
        });
        
        // Reset variables
        currentAmount = 0;
        activatedPixels = 0;
        availablePixels = [...Array(totalPixels).keys()];
        isAnimating = false;
        
        // Update progress display
        progressFill.style.width = '0%';
        progressText.textContent = `$0 / $${targetAmount.toLocaleString()}`;
        
        // Start new cycle after delay
        setTimeout(() => {
            startStoryProgressSimulation();
        }, 1000);
    }
    
    function startStoryProgressSimulation() {
        if (isAnimating) return;
        isAnimating = true;
        
        const simulateProgress = () => {
            if (currentAmount < targetAmount) {
                // Simulate donations coming in - slower and smoother
                currentAmount += Math.random() * 80 + 20; // $20-$100 donations (smaller)
                if (currentAmount > targetAmount) currentAmount = targetAmount;
                
                // Calculate required pixels based on progress percentage
                const pixelProgressPercent = currentAmount / targetAmount;
                const requiredPixels = Math.floor(totalPixels * pixelProgressPercent);
                
                // Activate pixels randomly (like Mona Lisa) - but slower
                let pixelsToActivate = Math.min(requiredPixels - activatedPixels, 2); // Max 2 pixels per update
                while (pixelsToActivate > 0 && activatedPixels < totalPixels && availablePixels.length > 0) {
                    // Pick random available pixel
                    const randomIndex = Math.floor(Math.random() * availablePixels.length);
                    const pixelIndex = availablePixels[randomIndex];
                    availablePixels.splice(randomIndex, 1); // Remove from available
                    
                    // Activate the pixel (black and white to color) - like Mona Lisa
                    const pixel = pixels[pixelIndex];
                    pixel.style.filter = 'grayscale(0%)';
                    pixel.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        pixel.style.transform = 'scale(1)';
                    }, 150);
                    
                    activatedPixels++;
                    pixelsToActivate--;
                }
                
                // Update progress bar (based on actual progress)
                const progressPercent = (activatedPixels / totalPixels) * 100;
                progressFill.style.width = progressPercent + '%';
                progressText.textContent = `$${Math.floor(currentAmount).toLocaleString()} / $${targetAmount.toLocaleString()}`;
                
                // Schedule next update - slower and smoother (200ms instead of 80ms)
                setTimeout(simulateProgress, 200);
            } else {
                // Pause at max for 8 seconds like Mona Lisa
                setTimeout(() => {
                    resetStoryCycle();
                }, 8000);
            }
        };
        
        simulateProgress();
    }
    
    // Start the first cycle
    resetStoryCycle();
}

// Animate pixels for story cards (legacy function - kept for compatibility)
function animateStoryPixels(card, storyIndex) {
    // This function is now replaced by startStoryAnimationCycle
    console.log('animateStoryPixels called - using new cycle system instead');
}

// Initialize gradient background with spheres and particles
function initGradientBackground() {
    console.log('Initializing gradient background...');
    
    // Create gradient background container
    const gradientBackground = document.createElement('div');
    gradientBackground.className = 'gradient-background';
    
    // Create gradient spheres
    const sphere1 = document.createElement('div');
    sphere1.className = 'gradient-sphere sphere-1';
    gradientBackground.appendChild(sphere1);
    
    const sphere2 = document.createElement('div');
    sphere2.className = 'gradient-sphere sphere-2';
    gradientBackground.appendChild(sphere2);
    
    const sphere3 = document.createElement('div');
    sphere3.className = 'gradient-sphere sphere-3';
    gradientBackground.appendChild(sphere3);
    
    // Create central glow
    const glow = document.createElement('div');
    glow.className = 'glow';
    gradientBackground.appendChild(glow);
    
    // Create grid overlay
    const grid = document.createElement('div');
    grid.className = 'grid-overlay';
    gradientBackground.appendChild(grid);
    
    // Create particles container
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.id = 'particles-container';
    gradientBackground.appendChild(particlesContainer);
    
    // Add to body
    document.body.appendChild(gradientBackground);
    
    // Create particle effect (ultra optimized)
    const particleCount = 20; // Further reduced for performance
    const colors = ['#822e2e', '#c49b66', '#2e4e32', '#ffffff', '#ff6b6b'];
    let mouseParticleCount = 0;
    const maxMouseParticles = 4; // Reduced mouse particles
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random color
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        
        // Fixed size for better performance
        const size = Math.floor(Math.random() * 3) + 2; // 2-4px
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Initial position
        resetParticle(particle);
        
        particlesContainer.appendChild(particle);
        
        // Animate
        animateParticle(particle);
    }
    
    function resetParticle(particle) {
        // Random position
        const posX = Math.floor(Math.random() * 100);
        const posY = Math.floor(Math.random() * 100);
        
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = '0';
        
        return {
            x: posX,
            y: posY
        };
    }
    
    function animateParticle(particle) {
        // Initial position
        const pos = resetParticle(particle);
        
        // Ultra optimized animation properties
        const duration = Math.floor(Math.random() * 4) + 6; // 6-9s - slower
        const delay = Math.floor(Math.random() * 3) + 1; // 1-3s delay - longer
        
        // Animate with ultra optimized timing
        setTimeout(() => {
            particle.style.transition = `all ${duration}s ease-out`;
            particle.style.opacity = Math.random() * 0.3 + 0.2; // 0.2-0.5 opacity - lower
            
            // Minimal movement
            const moveX = pos.x + (Math.floor(Math.random() * 12) - 6);
            const moveY = pos.y - Math.floor(Math.random() * 15); // Move upwards less
            
            particle.style.left = `${moveX}%`;
            particle.style.top = `${moveY}%`;
            
            // Reset after animation completes
            setTimeout(() => {
                animateParticle(particle);
            }, duration * 1000);
        }, delay * 1000);
    }
    
        // Ultra optimized mouse interaction with heavy throttling
    let lastMouseTime = 0;
    const mouseThrottle = 150; // 150ms between events - much slower
    let isMonaLisaActive = false;
    
    // Monitor Mona Lisa activity
    function checkMonaLisaActivity() {
        const monaLisaPixels = document.querySelectorAll('.pixel.active');
        isMonaLisaActive = monaLisaPixels.length > 10; // If more than 10 pixels active
        
        // Adjust particle behavior based on Mona Lisa activity
        if (isMonaLisaActive) {
            // Pause particle animations during Mona Lisa peak
            const particles = document.querySelectorAll('.particle');
            particles.forEach(particle => {
                particle.style.transition = 'none';
                particle.style.opacity = '0.1';
            });
            
            // Pause sphere animations during peak
            const spheres = document.querySelectorAll('.gradient-sphere');
            spheres.forEach(sphere => {
                sphere.style.animationPlayState = 'paused';
            });
        } else {
            // Resume animations when Mona Lisa is less active
            const particles = document.querySelectorAll('.particle');
            particles.forEach(particle => {
                particle.style.transition = 'all 6s ease-out';
                particle.style.opacity = '0.3';
            });
            
            const spheres = document.querySelectorAll('.gradient-sphere');
            spheres.forEach(sphere => {
                sphere.style.animationPlayState = 'running';
            });
        }
    }
    
    // Check every 2 seconds
    setInterval(checkMonaLisaActivity, 2000);
    
    document.addEventListener('mousemove', (e) => {
        // Skip mouse interaction if Mona Lisa is very active
        if (isMonaLisaActive) return;
        
        const now = Date.now();
        if (now - lastMouseTime < mouseThrottle) return;
        lastMouseTime = now;
        
        if (mouseParticleCount >= maxMouseParticles) return;
        
        // Create particles at mouse position
        const mouseX = (e.clientX / window.innerWidth) * 100;
        const mouseY = (e.clientY / window.innerHeight) * 100;
        
        // Create 1 particle per mouse move
        for (let i = 0; i < 1; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random color
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = color;
            
            // Fixed size
            const size = Math.floor(Math.random() * 3) + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Position at mouse with slight offset
            const offsetX = mouseX + (Math.floor(Math.random() * 8) - 4);
            const offsetY = mouseY + (Math.floor(Math.random() * 8) - 4);
            particle.style.left = `${offsetX}%`;
            particle.style.top = `${offsetY}%`;
            particle.style.opacity = '0.7';
            
            particlesContainer.appendChild(particle);
            mouseParticleCount++;
            
            // Animate outward
            setTimeout(() => {
                particle.style.transition = 'all 0.8s ease-out';
                particle.style.left = `${offsetX + (Math.floor(Math.random() * 16) - 8)}%`;
                particle.style.top = `${offsetY + (Math.floor(Math.random() * 16) - 8)}%`;
                particle.style.opacity = '0';
                
                // Remove after animation
                setTimeout(() => {
                    particle.remove();
                    mouseParticleCount--;
                }, 800);
            }, 10);
        }
        
        // Optimized sphere movement (much less frequent)
        if (Math.random() > 0.8) { // 20% chance - reduced frequency
            const spheres = document.querySelectorAll('.gradient-sphere');
            const moveX = (e.clientX / window.innerWidth - 0.5) * 4; // Reduced movement
            const moveY = (e.clientY / window.innerHeight - 0.5) * 4;
            
            spheres.forEach(sphere => {
                sphere.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        }
    });
    
    console.log('Gradient background initialized with', particleCount, 'particles');
}



// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    
    // Initialize gradient background and particles
    initGradientBackground();
    
    // Initialize Mona Lisa effect
    createMonaLisaEffect();
    
    // Initialize features section
    initFeaturesSection();
    
    // Initialize pixel bridge
    initPixelBridge();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Add ripple effects
    addRippleEffect();
    
    // Initialize features headline
    initFeaturesHeadline();
    
    // Initialize orbital system
    initOrbitalSystem();
    
    // Initialize Real Stories
    initRealStories();
    
    // Force test Real Stories after 3 seconds
    setTimeout(() => {
        console.log('🧪 Force testing Real Stories...');
        const storyCards = document.querySelectorAll('.story-card');
        console.log(`Force test found ${storyCards.length} story cards`);
        
        if (storyCards.length === 0) {
            console.log('❌ No story cards found!');
            // Try to find by different selectors
            const realStoriesSection = document.querySelector('.real-stories');
            console.log('Real stories section:', !!realStoriesSection);
            if (realStoriesSection) {
                const allDivs = realStoriesSection.querySelectorAll('div');
                console.log(`Found ${allDivs.length} divs in real-stories section`);
                
                // Try to find story cards by data attribute
                const storyCardsByData = realStoriesSection.querySelectorAll('[data-story]');
                console.log(`Found ${storyCardsByData.length} cards by data-story attribute`);
                
                if (storyCardsByData.length > 0) {
                    console.log('✅ Found cards by data-story, forcing animation...');
                    storyCardsByData.forEach((card, index) => {
                        console.log(`Forcing animation for story ${index + 1}`);
                        startStoryAnimationCycle(card, index);
                    });
                }
            }
        } else {
            console.log('✅ Story cards found, forcing animation...');
            storyCards.forEach((card, index) => {
                console.log(`Forcing animation for story ${index + 1}`);
                startStoryAnimationCycle(card, index);
            });
        }
    }, 3000);
    
    console.log('Initialization complete');
    
    // Initialize logo cursor tracking
    initLogoCursorTracking();
    
});

// Logo cursor tracking and rotation
function initLogoCursorTracking() {
    const logo = document.querySelector('.orbit-logo');
    if (!logo) {
        console.log('Logo not found for cursor tracking');
        return;
    }
    
    let isHovering = false;
    
    // Mouse enter - start tracking
    logo.addEventListener('mouseenter', () => {
        isHovering = true;
        logo.style.animation = 'none'; // Pause pulse animation
    });
    
    // Mouse leave - resume pulse animation
    logo.addEventListener('mouseleave', () => {
        isHovering = false;
        logo.style.animation = 'logoPulse 3s ease-in-out infinite';
        logo.style.transform = 'scale(1) rotate(0deg)';
        logo.style.filter = 'brightness(1) drop-shadow(0 0 10px rgba(249, 109, 92, 0.3))';
    });
    
    // Mouse move - rotate based on cursor position
    logo.addEventListener('mousemove', (e) => {
        if (!isHovering) return;
        
        const rect = logo.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        
        // Calculate rotation angle (max 15 degrees)
        const maxRotation = 15;
        const rotationX = (deltaY / (rect.height / 2)) * maxRotation;
        const rotationY = (deltaX / (rect.width / 2)) * maxRotation;
        
        // Apply 3D rotation with perspective
        logo.style.transform = `scale(1.2) rotateX(${-rotationX}deg) rotateY(${rotationY}deg)`;
        
        // Add glow effect based on cursor distance
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = Math.sqrt((rect.width / 2) * (rect.width / 2) + (rect.height / 2) * (rect.height / 2));
        const intensity = Math.max(0.3, 1 - (distance / maxDistance));
        
        logo.style.filter = `brightness(${1 + intensity * 0.3}) drop-shadow(0 0 ${20 + intensity * 30}px rgba(249, 109, 92, ${0.3 + intensity * 0.4}))`;
    });
    
    console.log('Logo cursor tracking initialized');
}

// Mobile Menu Functionality - Enhanced Version with Responsive Support
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const nav = document.querySelector('.nav');
    const header = document.querySelector('.header');
    
    if (!mobileMenuToggle || !nav) {
        console.log('Mobile menu elements not found');
        return;
    }
    
    // Set up ARIA attributes
    mobileMenuToggle.setAttribute('aria-label', 'Toggle navigation menu');
    mobileMenuToggle.setAttribute('aria-controls', 'primary-navigation');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    nav.id = 'primary-navigation';
    
    // Check if we're on mobile
    const mql = window.matchMedia('(max-width: 768px)');
    
    // Header scroll effect
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Unified close menu function
    function closeMenu() {
        mobileMenuToggle.classList.remove('active');
        nav.classList.remove('active');
        document.body.classList.remove('menu-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        // On mobile, hide the nav
        if (mql.matches) {
            nav.style.display = 'none';
        }
    }
    
    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', (e) => {
        if (!mql.matches) return; // Only work on mobile
        e.stopPropagation();
        const isActive = nav.classList.contains('active');
        
        if (isActive) {
            closeMenu();
        } else {
            nav.style.display = 'flex';
            mobileMenuToggle.classList.add('active');
            nav.classList.add('active');
            document.body.classList.add('menu-open');
            mobileMenuToggle.setAttribute('aria-expanded', 'true');
        }
    });
    
    // Close menu when clicking on nav links
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mql.matches) {
                closeMenu();
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mql.matches) return;
        if (!mobileMenuToggle.contains(e.target) && !nav.contains(e.target)) {
            closeMenu();
        }
    });
    
    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (!mql.matches) return;
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Handle breakpoint changes
    mql.addEventListener('change', (e) => {
        if (!e.matches) {
            // Switched to desktop - clean up mobile state
            nav.classList.remove('active');
            nav.style.display = '';
            document.body.classList.remove('menu-open');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            mobileMenuToggle.classList.remove('active');
        } else {
            // Switched to mobile - ensure closed state
            nav.classList.remove('active');
            nav.style.display = 'none';
            document.body.classList.remove('menu-open');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            mobileMenuToggle.classList.remove('active');
        }
    });
    
    // Add scroll listener for header effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    console.log('Enhanced mobile menu initialized with responsive support');
}

// Mobile Modal Management
function initMobileModals() {
    const featureCapsules = document.querySelectorAll('.feature-capsule');
    const infoPanels = document.querySelectorAll('.info-panel');
    
    featureCapsules.forEach((capsule, index) => {
        capsule.addEventListener('click', (e) => {
            e.preventDefault();
            const panel = document.querySelector(`.info-panel[data-panel="${index + 1}"]`);
            if (panel) {
                showMobileModal(panel);
            }
        });
    });
    
    // Close modal functionality
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('mobile-close-btn') || 
            e.target.classList.contains('mobile-modal-overlay')) {
            closeAllMobileModals();
        }
    });
    
    // Handle escape key for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllMobileModals();
        }
    });
}

function showMobileModal(panel) {
    // Create overlay if it doesn't exist
    let overlay = document.querySelector('.mobile-modal-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'mobile-modal-overlay';
        document.body.appendChild(overlay);
    }
    
    // Show overlay
    overlay.classList.add('active');
    
    // Show panel
    panel.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Add close button if not present
    if (!panel.querySelector('.mobile-close-btn')) {
        const closeBtn = document.createElement('button');
        closeBtn.className = 'mobile-close-btn';
        closeBtn.innerHTML = '<span></span><span></span>';
        panel.appendChild(closeBtn);
        
        closeBtn.addEventListener('click', () => {
            closeAllMobileModals();
        });
    }
}

function closeAllMobileModals() {
    const overlays = document.querySelectorAll('.mobile-modal-overlay');
    const panels = document.querySelectorAll('.info-panel');
    
    overlays.forEach(overlay => overlay.classList.remove('active'));
    panels.forEach(panel => panel.classList.remove('active'));
    
    // Restore body scroll
    document.body.style.overflow = '';
}

// Enhanced touch interactions for mobile
function initMobileTouchInteractions() {
    // Add touch feedback to interactive elements
    const touchElements = document.querySelectorAll('.flow-step, .feature-capsule, .cta-button');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
        
        element.addEventListener('touchcancel', function() {
            this.style.transform = '';
        });
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize all mobile functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initMobileModals();
    initMobileTouchInteractions();
    
    // Add viewport meta tag if not present
    if (!document.querySelector('meta[name="viewport"]')) {
        const viewport = document.createElement('meta');
        viewport.name = 'viewport';
        viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
        document.head.appendChild(viewport);
    }
});