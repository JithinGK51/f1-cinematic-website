# Setup Guide

## Installation

1. Install all dependencies:
```bash
npm install
```

## Key Dependencies

### Core Framework
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development

### Animation & Motion
- **GSAP** - High-performance animations
- **ScrollTrigger** - Scroll-driven animations (included with GSAP)
- **Framer Motion** - Micro-interactions
- **Lenis** - Smooth scrolling

### 3D Graphics
- **Three.js** - 3D library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber

### UI Components
- **Shadcn/ui** - Base component library
- **Radix UI** - Accessible primitives (via Shadcn/ui)
- **Tailwind CSS** - Styling

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts & SmoothScroll
│   ├── page.tsx            # Main page with lazy-loaded components
│   └── globals.css         # Global styles + Shadcn/ui variables
├── components/
│   ├── ui/                 # Shadcn/ui base components
│   │   └── button.tsx
│   ├── ThreeBackground.tsx # WebGL 3D background
│   ├── SmoothScroll.tsx    # Lenis smooth scrolling wrapper
│   ├── LoadingScreen.tsx   # Initial loading animation
│   ├── Navigation.tsx      # Sticky nav with Framer Motion
│   ├── Hero.tsx            # Hero section with animations
│   ├── SpeedSection.tsx    # Speed showcase
│   ├── StatsSection.tsx    # Animated statistics
│   ├── InteractiveSection.tsx # Interactive elements
│   └── Footer.tsx          # Footer component
└── lib/
    └── utils.ts            # Utility functions (cn helper)
```

## Performance Features

1. **Lazy Loading**: All major components use React.lazy()
2. **Code Splitting**: Automatic via Next.js dynamic imports
3. **Three.js SSR**: Disabled for WebGL background (client-only)
4. **GSAP Cleanup**: Proper ScrollTrigger cleanup on unmount
5. **Lenis Integration**: Synced with GSAP ticker for smooth performance

## Running the Project

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

**Note**: WebGL support required for Three.js background. Falls back gracefully if not available.
