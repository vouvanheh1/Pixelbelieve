# PixelStarter Landing Page

A modern, clean landing page for PixelStarter — a platform for creators to launch their ideas without KYC, Web3 hassle, or anyone's approval.

## 🎯 Overview

PixelStarter is a platform that allows creators to turn their ideas into pixel maps where every dollar donated becomes a colored pixel. Each pixel is minted as an NFT and sent to the backer, creating proof of participation.

## ✨ Features

- **Modern Design**: Clean, contrast-rich design inspired by framer.com, mirror.xyz, and vers.design
- **Interactive Pixel Maps**: Dynamic pixel visualizations that respond to user interaction
- **Scroll Animations**: Smooth reveal animations as users scroll through the page
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **No Web3 Dependencies**: Pure HTML, CSS, and JavaScript implementation
- **Performance Optimized**: Throttled scroll events and efficient animations

## 🏗️ Structure

The landing page includes all sections from the technical specification:

1. **Hero Section** - Main introduction with pixel map visualization
2. **Manifest Block** - Explains the platform's philosophy and key points
3. **How It Works** - 4-step process explanation
4. **Pixel = NFT = Proof** - Visual explanation of the concept
5. **Why It Matters** - Philosophical statement on dark background
6. **Borderless by Default** - Global accessibility features
7. **No Custody. No Risk.** - Smart contract explanation
8. **Real Stories** - The Syrian Animator case study
9. **Backed Campaigns** - Preview of successful campaigns
10. **Call to Action** - Final conversion section
11. **Footer** - Links and branding

## 🎨 Design System

### Colors
- **Primary**: Black (#000000)
- **Secondary**: White (#ffffff)
- **Accent**: Blue gradient (#3b82f6 to #1d4ed8)
- **Text**: Gray scale (#6b7280, #9ca3af)
- **Backgrounds**: Light gray (#f8fafc), Dark gray (#111827)

### Typography
- **Primary Font**: Inter (body text)
- **Display Font**: Space Grotesk (headings)

### Animations
- Fade-in animations on scroll
- Pixel map interactions
- Hover effects on interactive elements
- Ripple effects on buttons

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in a web browser
3. **No build process required** - it's ready to use!

### File Structure
```
PixelStarter/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Interactive functionality
└── README.md           # This documentation
```

## 🎮 Interactive Features

### Pixel Maps
- **Hero Map**: 20x20 grid with cross pattern and random animations
- **Story Map**: 25x25 grid with complex pattern for the Syrian Animator story
- **Campaign Maps**: 15x15 grids with gradient-like patterns

### Animations
- **Scroll-triggered**: Sections animate in as they enter the viewport
- **Hover effects**: Interactive elements respond to mouse interaction
- **Pixel animations**: Random pixels light up periodically
- **Button ripples**: Click effects on CTA buttons

## 📱 Responsive Design

The landing page is fully responsive with breakpoints at:
- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px-1199px (adjusted grid layouts)
- **Mobile**: <768px (single column, optimized spacing)

## 🔧 Customization

### Colors
Modify the CSS custom properties in `:root` to change the color scheme:

```css
:root {
    --accent-color: #your-color;
    --accent-gradient: linear-gradient(135deg, #color1 0%, #color2 100%);
}
```

### Pixel Maps
Adjust the pixel map configurations in `script.js`:

```javascript
const heroMap = new PixelMap('heroPixelMap', {
    width: 20,           // Grid width
    height: 20,          // Grid height
    pixelSize: 15,       // Pixel size in px
    animationDelay: 150  // Animation timing
});
```

### Content
All text content is in the HTML file and can be easily modified without touching the code.

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Features Used**: CSS Grid, Flexbox, Intersection Observer API, CSS Custom Properties
- **Fallbacks**: Graceful degradation for older browsers

## 📈 Performance

- **Optimized Images**: No heavy image assets, using CSS and SVG
- **Throttled Events**: Scroll events are throttled to 60fps
- **Efficient Animations**: Using CSS transforms and opacity for smooth performance
- **Minimal Dependencies**: No external libraries or frameworks

## 🎯 Conversion Optimization

- **Clear CTAs**: Prominent "Support the Idea" buttons
- **Social Proof**: Real stories and backed campaigns
- **Trust Signals**: "No Custody. No Risk." messaging
- **Urgency**: "Be part of the first wave" language

## 🔗 External Links

- **Primary CTA**: Links to http://belief.com
- **Footer Links**: Twitter, Telegram, GitHub, Terms, Privacy (placeholder links)

## 📝 License

This project is created for PixelStarter. The design and implementation are custom-built based on the provided technical specification.

---

**Built with stubborn love** ❤️ 