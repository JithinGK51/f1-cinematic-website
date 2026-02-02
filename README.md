# 🏎️ F1 Cinematic Website

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock)
![Three.js](https://img.shields.io/badge/Three.js-0.160-000000?style=for-the-badge&logo=three.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

A futuristic, immersive, cinematic website inspired by [kprverse.com](https://kprverse.com) and the Formula 1 official website. This project delivers a high-energy, premium, motion-driven experience with award-winning design principles.

[🚀 Live Demo](#) • [📖 Documentation](#documentation) • [🐛 Report Bug](https://github.com/JithinGK51/f1-cinematic-website/issues) • [💡 Request Feature](https://github.com/JithinGK51/f1-cinematic-website/issues)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Getting Started](#-getting-started)
- [📁 Project Structure](#-project-structure)
- [🎨 Key Components](#-key-components)
- [⚡ Performance](#-performance)
- [♿ Accessibility](#-accessibility)
- [📝 Scripts](#-scripts)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🙏 Credits](#-credits)

## ✨ Features

- 🎬 **Cinematic Animations** - GSAP-powered smooth animations and transitions
- 🏎️ **F1-Inspired Design** - Dark theme with neon red accents and speed-driven aesthetics
- ⚡ **Scroll-Driven Storytelling** - Parallax effects and scroll-triggered animations with Lenis smooth scrolling
- 🎯 **Interactive Elements** - Click-and-hold mechanics, hover effects, and dynamic transitions
- 🌐 **3D WebGL Background** - Subtle Three.js particle system and speed lines
- 🎭 **Micro-Interactions** - Framer Motion for button presses, hovers, and transitions
- 📱 **Fully Responsive** - Desktop-first design optimized for mobile devices
- 🎨 **Premium Typography** - Custom fonts (Orbitron, Inter) and gradient text effects
- ✨ **Performance Optimized** - Lazy loading, code splitting, and smooth 60fps animations
- 🧩 **Shadcn/ui Components** - Reusable, accessible base components
- ♿ **Accessible** - ARIA roles, semantic HTML, keyboard navigation
- 🔍 **SEO-Ready** - Comprehensive meta tags and Open Graph support

## 🛠️ Tech Stack

### Core Framework
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework

### Animation & Motion
- **GSAP 3.12** - High-performance animation library
- **ScrollTrigger** - Scroll-driven animations (included with GSAP)
- **Framer Motion** - Micro-interactions and component animations
- **Lenis** - Smooth scrolling library

### 3D Graphics
- **Three.js** - 3D library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber

### UI Components
- **Shadcn/ui** - Base component library
- **Radix UI** - Accessible primitives (via Shadcn/ui)
- **Lucide React** - Modern icon library

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher (or **yarn** 1.22+)
- **Git** for version control

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/JithinGK51/f1-cinematic-website.git
cd f1-cinematic-website
```

2. **Install dependencies**

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

3. **Environment Variables (Optional)**

Create a `.env.local` file in the root directory for environment-specific variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
GOOGLE_VERIFICATION=your-google-verification-code
```

4. **Run development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

5. **Build for production**

```bash
npm run build
npm start
```

## 📁 Project Structure

```
f1-cinematic-website/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with fonts & providers
│   ├── page.tsx                 # Main page with lazy-loaded sections
│   └── globals.css              # Global styles, utilities, animations
├── components/                   # React components
│   ├── ui/                      # Shadcn/ui base components
│   │   └── button.tsx
│   ├── AboutSection.tsx         # About/Story section
│   ├── ContactSection.tsx       # Contact/CTA section
│   ├── CustomCursor.tsx         # Custom cursor component
│   ├── Footer.tsx               # Footer with immersive reveal
│   ├── GallerySection.tsx       # Media/Gallery section
│   ├── Hero.tsx                 # Full-screen hero section
│   ├── InteractiveSection.tsx   # Interactive elements
│   ├── LoadingScreen.tsx        # Animated loader
│   ├── Navigation.tsx           # Sticky navigation
│   ├── NoiseTexture.tsx         # Noise texture overlay
│   ├── SectionTransition.tsx    # Cinematic section transitions
│   ├── SmoothScroll.tsx         # Lenis smooth scroll wrapper
│   ├── SpeedSection.tsx         # Speed showcase
│   ├── StatsSection.tsx         # Animated statistics
│   ├── ThreeBackground.tsx      # 3D WebGL background
│   └── TimelineSection.tsx      # Horizontal scroll timeline
├── lib/                          # Utility functions
│   ├── accessibility.ts         # Accessibility helpers
│   ├── responsive.ts           # Responsive utilities
│   └── utils.ts                # General utilities (cn function)
├── public/                       # Static assets
│   ├── favicon.ico
│   └── og-image.jpg             # Open Graph image
├── components.json               # Shadcn/ui configuration
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## 🎨 Key Components

### Hero Section
- Full-screen height with 3D background
- Animated headline with GSAP
- Parallax scroll effects
- Call-to-action buttons with micro-interactions

### About / Story Section
- Scroll-triggered animations
- Story timeline with year badges
- Parallax image effects
- Glassmorphism cards

### Experience / Timeline Section
- Horizontal scroll implementation
- GSAP ScrollTrigger pinning
- Timeline items with achievements
- Smooth scroll-driven animations

### Media / Gallery Section
- Parallax images and videos
- Grid layout with hover effects
- Category labels
- Overlay animations

### Tech / Stats Section
- Animated counters (scroll-triggered)
- Glassmorphism cards
- Hover effects with Framer Motion
- Gradient overlays

### Contact / CTA Section
- Contact form with validation
- Contact information cards
- Glassmorphism styling
- Form animations

## 🎯 GSAP Animation Logic

### ScrollTrigger Setup

All scroll-driven animations use GSAP ScrollTrigger:

```typescript
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugin
gsap.registerPlugin(ScrollTrigger)

// Use gsap.context for scoped animations
const ctx = gsap.context(() => {
  gsap.from(element, {
    y: 100,
    opacity: 0,
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
    },
  })
}, containerRef)

// Cleanup
return () => ctx.revert()
```

### Animation Patterns

- **Fade In**: `opacity: 0 → 1` with `y` translation
- **Parallax**: `scrub: 1` for smooth scroll-linked animations
- **Stagger**: Multiple elements animated with delay
- **Horizontal Scroll**: Pin container and animate `x` position

## 🌐 Three.js Scene Setup

The 3D background uses React Three Fiber:

```typescript
import { Canvas } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

// Particles component
function Particles() {
  const particles = useMemo(() => {
    // Generate particle positions
  }, [])
  
  return (
    <Points positions={particles}>
      <PointMaterial color="#E10600" size={0.05} />
    </Points>
  )
}

// Scene setup
<Canvas camera={{ position: [0, 0, 5] }}>
  <Particles />
  <SpeedLines />
</Canvas>
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  'f1-red': '#E10600',        // Primary red accent
  'f1-accent': '#E10600',     // Main accent color
  'f1-neon-red': '#FF1A1A',   // Bright red
  'f1-dark-red': '#B80000',   // Dark red
  'f1-purple': '#8B5CF6',     // Purple accent
  'f1-dark': '#0A0A0A',       // Dark background
  'f1-gray': '#1A1A1A',       // Gray backgrounds
  'f1-light-gray': '#2A2A2A', // Light gray
}
```

### Typography

Fonts are configured in `app/layout.tsx`:

- **Display**: Orbitron (for headings)
- **Body**: Inter (for body text)

### Animations

Modify animation timings in component files:

- **Duration**: `duration: 1.2` (seconds)
- **Easing**: `ease: 'power3.out'`
- **Delay**: `delay: 0.3`

## ⚡ Performance Optimizations

- **Lazy Loading**: All major components use `React.lazy()`
- **Code Splitting**: Automatic via Next.js dynamic imports
- **Three.js Optimization**: WebGL background only loads on client-side (SSR disabled)
- **GSAP ScrollTrigger**: Efficient scroll-driven animations with proper cleanup
- **Lenis Integration**: Smooth scrolling with GSAP ticker synchronization
- **Optimized Animations**: 60fps performance with hardware acceleration
- **Minimal Bundle Size**: Tree-shaking and optimized imports

## ♿ Accessibility

- **ARIA Roles**: Proper semantic HTML and ARIA attributes
- **Keyboard Navigation**: Full keyboard support with visible focus indicators
- **Screen Readers**: Semantic HTML and ARIA labels
- **Skip Links**: Skip to main content functionality
- **Focus Management**: Proper focus trapping and restoration

## 🔍 SEO

- **Meta Tags**: Comprehensive Open Graph and Twitter Card support
- **Structured Data**: Semantic HTML for better indexing
- **Sitemap**: Auto-generated by Next.js
- **Robots.txt**: Configured for search engines

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note**: WebGL support required for Three.js background. Falls back gracefully if not available.

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🐛 Troubleshooting

### GSAP ScrollTrigger Errors

If you encounter ScrollTrigger errors:

1. Ensure `gsap.registerPlugin(ScrollTrigger)` is called
2. Use `useLayoutEffect` instead of `useEffect`
3. Validate DOM elements exist before animating
4. Use `gsap.context()` for proper cleanup

### Three.js Not Rendering

1. Check WebGL support: `gl.getParameter(gl.VERSION)`
2. Ensure component is client-side only (`'use client'`)
3. Verify Canvas is not hidden or has zero dimensions

### Build Errors

1. Clear `.next` folder: `rm -rf .next`
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check TypeScript errors: `npm run build`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://greensock.com/docs/)
- [Three.js Documentation](https://threejs.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn/ui Documentation](https://ui.shadcn.com/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Credits

Inspired by:
- [KPR](https://kprverse.com) - Awwwards Site of the Year 2022
- Formula 1 Official Website
- Award-winning designs from Awwwards & CSS Design Awards

## 👤 Author

**JithinGK51**

- GitHub: [@JithinGK51](https://github.com/JithinGK51)
- Project Link: [https://github.com/JithinGK51/f1-cinematic-website](https://github.com/JithinGK51/f1-cinematic-website)

---

<div align="center">

Built with ❤️ using Next.js, GSAP, and Three.js

⭐ Star this repo if you find it helpful!

</div>
