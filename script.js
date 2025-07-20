// Pixel Map Generation and Animation
class PixelMap {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.options = {
            width: options.width || 20,
            height: options.height || 20,
            pixelSize: options.pixelSize || 15,
            colors: options.colors || ['#3b82f6', '#1d4ed8', '#10b981', '#f59e0b', '#ef4444'],
            animationDelay: options.animationDelay || 100,
            ...options
        };
        
        this.pixels = [];
        this.init();
    }
    
    init() {
        if (!this.container) return;
        
        this.container.style.display = 'grid';
        this.container.style.gridTemplateColumns = `repeat(${this.options.width}, ${this.options.pixelSize}px)`;
        this.container.style.gridTemplateRows = `repeat(${this.options.height}, ${this.options.pixelSize}px)`;
        this.container.style.gap = '1px';
        this.container.style.padding = '10px';
        
        this.createPixels();
    }
    
    createPixels() {
        for (let y = 0; y < this.options.height; y++) {
            for (let x = 0; x < this.options.width; x++) {
                const pixel = document.createElement('div');
                pixel.style.width = `${this.options.pixelSize}px`;
                pixel.style.height = `${this.options.pixelSize}px`;
                pixel.style.backgroundColor = '#1f2937';
                pixel.style.borderRadius = '2px';
                pixel.style.transition = 'all 0.3s ease';
                pixel.style.cursor = 'pointer';
                
                // Add hover effect
                pixel.addEventListener('mouseenter', () => {
                    if (pixel.style.backgroundColor === '#1f2937') {
                        pixel.style.backgroundColor = this.getRandomColor();
                        pixel.style.transform = 'scale(1.1)';
                    }
                });
                
                pixel.addEventListener('mouseleave', () => {
                    if (pixel.style.backgroundColor !== '#1f2937') {
                        pixel.style.transform = 'scale(1)';
                    }
                });
                
                this.container.appendChild(pixel);
                this.pixels.push(pixel);
            }
        }
    }
    
    getRandomColor() {
        return this.options.colors[Math.floor(Math.random() * this.options.colors.length)];
    }
    
    animateRandomPixels(count = 10, delay = 2000) {
        const animate = () => {
            for (let i = 0; i < count; i++) {
                const randomPixel = this.pixels[Math.floor(Math.random() * this.pixels.length)];
                const color = this.getRandomColor();
                
                setTimeout(() => {
                    randomPixel.style.backgroundColor = color;
                    randomPixel.style.transform = 'scale(1.2)';
                    
                    setTimeout(() => {
                        randomPixel.style.transform = 'scale(1)';
                    }, 300);
                }, i * this.options.animationDelay);
            }
        };
        
        animate();
        setInterval(animate, delay);
    }
    
    createPattern(pattern) {
        // Create specific patterns for different sections
        if (pattern === 'hero') {
            // Create a simple pattern with some colored pixels
            const centerX = Math.floor(this.options.width / 2);
            const centerY = Math.floor(this.options.height / 2);
            
            // Create a cross pattern
            for (let i = 0; i < this.options.width; i++) {
                const pixel1 = this.pixels[centerY * this.options.width + i];
                const pixel2 = this.pixels[i * this.options.width + centerX];
                
                if (pixel1) pixel1.style.backgroundColor = this.getRandomColor();
                if (pixel2) pixel2.style.backgroundColor = this.getRandomColor();
            }
        } else if (pattern === 'story') {
            // Create a more complex pattern for the story section
            const colors = ['#3b82f6', '#10b981', '#f59e0b'];
            let colorIndex = 0;
            
            for (let i = 0; i < this.pixels.length; i += 3) {
                if (this.pixels[i]) {
                    this.pixels[i].style.backgroundColor = colors[colorIndex % colors.length];
                    colorIndex++;
                }
            }
        } else if (pattern === 'campaign') {
            // Create a gradient-like pattern for campaigns
            for (let y = 0; y < this.options.height; y++) {
                for (let x = 0; x < this.options.width; x++) {
                    const pixel = this.pixels[y * this.options.width + x];
                    if (pixel && Math.random() > 0.7) {
                        pixel.style.backgroundColor = this.getRandomColor();
                    }
                }
            }
        }
    }
}

// Scroll Animation Observer
class ScrollAnimator {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );
        
        this.init();
    }
    
    init() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(el => this.observer.observe(el));
    }
}

// Smooth Scrolling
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

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize pixel maps
    const heroMap = new PixelMap('heroPixelMap', {
        width: 20,
        height: 20,
        pixelSize: 15,
        animationDelay: 150
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    const storyMap = new PixelMap('storyPixelMap', {
        width: 25,
        height: 25,
        pixelSize: 16,
        animationDelay: 200
    });
    
    const campaign1 = new PixelMap('campaign1', {
        width: 15,
        height: 15,
        pixelSize: 13,
        animationDelay: 100
    });
    
    const campaign2 = new PixelMap('campaign2', {
        width: 15,
        height: 15,
        pixelSize: 13,
        animationDelay: 100
    });
    
    const campaign3 = new PixelMap('campaign3', {
        width: 15,
        height: 15,
        pixelSize: 13,
        animationDelay: 100
    });
    
    // Create patterns for different sections
    setTimeout(() => {
        heroMap.createPattern('hero');
        heroMap.animateRandomPixels(5, 3000);
        
        storyMap.createPattern('story');
        storyMap.animateRandomPixels(3, 4000);
        
        campaign1.createPattern('campaign');
        campaign2.createPattern('campaign');
        campaign3.createPattern('campaign');
    }, 1000);
    
    // Initialize scroll animations
    const scrollAnimator = new ScrollAnimator();
    
    // Add scroll animation classes to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (index > 0) { // Skip hero section
            section.classList.add('animate-on-scroll');
        }
    });
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Add some interactive effects
    addInteractiveEffects();
});

// Add interactive effects
function addInteractiveEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Add hover effects to key points
    const points = document.querySelectorAll('.point');
    points.forEach(point => {
        point.addEventListener('mouseenter', () => {
            point.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        point.addEventListener('mouseleave', () => {
            point.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Any scroll-based animations can go here
}, 16)); // ~60fps 