# Architecture Documentation

## 🏗️ System Architecture Overview

The F1 Cinematic Website is built on a modern, scalable architecture designed for premium brand experiences. This document explains the technical architecture, design patterns, and implementation decisions.

## 📐 Architecture Principles

### 1. Component-Based Architecture
- **Modular Components**: Each section is a self-contained, reusable component
- **Separation of Concerns**: UI, animations, and logic are clearly separated
- **Single Responsibility**: Each component has one clear purpose

### 2. Performance-First Design
- **Code Splitting**: Lazy loading for all major components
- **Optimized Animations**: 60fps target with hardware acceleration
- **Efficient Rendering**: React.memo and useMemo where appropriate
- **Bundle Optimization**: Tree-shaking and dynamic imports

### 3. Animation Architecture

#### GSAP Animation System
```
Component Mount
    ↓
useLayoutEffect (DOM ready)
    ↓
gsap.context() (scoped animations)
    ↓
ScrollTrigger Setup
    ↓
Animation Execution
    ↓
Cleanup on Unmount (ctx.revert())
```

#### Animation Layers
1. **Entry Animations**: Component mount animations (GSAP from)
2. **Scroll Animations**: ScrollTrigger-driven reveals
3. **Parallax Effects**: Scroll-linked position changes
4. **Micro-Interactions**: Framer Motion hover/tap states
5. **3D Background**: Three.js continuous animations

### 4. State Management
- **Local State**: useState for component-specific state
- **Refs**: useRef for DOM references and GSAP contexts
- **No Global State**: Avoids unnecessary re-renders

## 🎬 Animation System Architecture

### GSAP Integration Pattern

Every animated component follows this pattern:

```typescript
'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function AnimatedComponent() {
  const containerRef = useRef<HTMLElement>(null)
  const elementRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    // Validate refs exist
    if (!containerRef.current || !elementRef.current) return

    // Create scoped animation context
    const ctx = gsap.context(() => {
      // All animations scoped to this context
      gsap.from(elementRef.current, {
        // Animation properties
      })
    }, containerRef)

    // Cleanup: reverts all animations
    return () => ctx.revert()
  }, [])

  return <section ref={containerRef}>...</section>
}
```

### ScrollTrigger Patterns

#### Pattern 1: Fade In on Scroll
```typescript
gsap.from(element, {
  y: 100,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: element,
    start: 'top 80%', // When top of element hits 80% of viewport
    end: 'top 20%',   // Animation completes when top hits 20%
    scrub: false,     // Instant animation (not scroll-linked)
  },
})
```

#### Pattern 2: Parallax Effect
```typescript
gsap.to(element, {
  y: -100,
  scrollTrigger: {
    trigger: container,
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1, // Scroll-linked (smooth)
  },
})
```

#### Pattern 3: Horizontal Scroll
```typescript
// Pin container
const pinTrigger = ScrollTrigger.create({
  trigger: container,
  start: 'top top',
  end: () => `+=${scrollDistance}`,
  pin: true,
})

// Animate horizontally
gsap.to(timeline, {
  x: -scrollDistance,
  ease: 'none',
  scrollTrigger: {
    trigger: container,
    start: 'top top',
    end: () => `+=${scrollDistance}`,
    scrub: 1,
  },
})
```

### Framer Motion Integration

Framer Motion handles micro-interactions:

```typescript
<motion.div
  whileHover={{ scale: 1.05 }}      // Hover animation
  whileTap={{ scale: 0.95 }}         // Click animation
  transition={{                      // Spring physics
    type: 'spring',
    stiffness: 400,
    damping: 17,
  }}
>
```

## 🌐 Three.js Architecture

### Scene Setup

```typescript
<Canvas
  camera={{ position: [0, 0, 5], fov: 75 }}
  gl={{ alpha: true, antialias: true }}
>
  <Particles />
  <SpeedLines />
  <ambientLight intensity={0.5} />
</Canvas>
```

### Component Structure
- **Particles**: Point cloud with rotation animation
- **SpeedLines**: Line segments with rotation
- **Performance**: Optimized particle count, frustum culling

## 🎨 Styling Architecture

### Tailwind CSS System

#### Custom Theme
- **Colors**: F1-inspired palette with semantic naming
- **Typography**: Custom font families (Orbitron, Inter)
- **Spacing**: Consistent scale
- **Animations**: Custom keyframes

#### Utility Classes
- `.glass`: Glassmorphism effect
- `.glow-text`: Text glow
- `.text-gradient`: Gradient text
- `.grid-pattern`: Grid background

### CSS Architecture
1. **Base Styles**: Reset, typography
2. **Component Styles**: Component-specific
3. **Utility Classes**: Reusable patterns
4. **Animations**: Keyframes and transitions

## 🔄 Data Flow

### Component Lifecycle

```
1. Component Mounts
   ↓
2. useLayoutEffect Runs
   ↓
3. DOM Elements Validated
   ↓
4. GSAP Animations Setup
   ↓
5. ScrollTrigger Registration
   ↓
6. User Interaction
   ↓
7. Animation Execution
   ↓
8. Component Unmount
   ↓
9. Cleanup (ctx.revert())
```

### Event Flow

```
User Scroll
   ↓
Lenis Smooth Scroll
   ↓
ScrollTrigger Detection
   ↓
GSAP Animation Update
   ↓
DOM Update
   ↓
Visual Feedback
```

## 🧩 Component Architecture

### Section Components Pattern

All section components follow this structure:

```typescript
'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import SectionTransition from './SectionTransition'

export default function SectionComponent() {
  // 1. Refs for DOM elements
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // 2. GSAP animations setup
  useLayoutEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      // Animation logic
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // 3. Render with semantic HTML
  return (
    <SectionTransition>
      <section ref={sectionRef}>
        {/* Content */}
      </section>
    </SectionTransition>
  )
}
```

## 🚀 Performance Optimizations

### Code Splitting Strategy

```typescript
// Lazy load heavy components
const ThreeBackground = dynamic(() => import('@/components/ThreeBackground'), {
  ssr: false, // Client-side only
  loading: () => <LoadingFallback />,
})

// Lazy load sections
const Hero = lazy(() => import('@/components/Hero'))
```

### Animation Performance

1. **Hardware Acceleration**: Transform and opacity only
2. **Will-Change**: Hint browser for optimization
3. **RequestAnimationFrame**: Sync with browser paint
4. **Debouncing**: Limit scroll event handlers

### Bundle Optimization

- **Tree Shaking**: Remove unused code
- **Dynamic Imports**: Load on demand
- **Font Optimization**: Next.js font optimization
- **Image Optimization**: Next.js Image component

## 🔐 Security Architecture

### Headers Configuration
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

### Client-Side Security
- Input validation
- XSS prevention
- CSRF protection (via Next.js)

## ♿ Accessibility Architecture

### ARIA Implementation
- Semantic HTML
- ARIA labels and roles
- Live regions for dynamic content
- Focus management

### Keyboard Navigation
- Tab order
- Focus indicators
- Skip links
- Keyboard shortcuts

## 📊 Monitoring & Analytics

### Performance Monitoring
- Web Vitals tracking
- Animation performance
- Bundle size monitoring

### Error Tracking
- Error boundaries
- Console warnings
- Production error logging

## 🔧 Build Architecture

### Next.js Build Process

```
1. TypeScript Compilation
   ↓
2. Next.js Compilation
   ↓
3. Code Splitting
   ↓
4. Optimization
   ↓
5. Static Generation
   ↓
6. Bundle Output
```

### Production Build

- **Static Pages**: Pre-rendered where possible
- **Dynamic Routes**: Server-side rendered
- **API Routes**: Edge functions
- **Image Optimization**: Automatic optimization

## 🎯 Design Patterns Used

1. **Context Pattern**: GSAP context for scoped animations
2. **Observer Pattern**: ScrollTrigger observers
3. **Factory Pattern**: Component factories
4. **Singleton Pattern**: Global utilities
5. **Strategy Pattern**: Animation strategies

## 📈 Scalability Considerations

### Component Scalability
- Modular design allows easy addition
- Reusable patterns
- Consistent interfaces

### Performance Scalability
- Lazy loading prevents bundle bloat
- Code splitting for large apps
- Optimized animations scale well

### Maintenance Scalability
- Clear code structure
- Comprehensive comments
- Type safety with TypeScript

---

This architecture ensures a premium, performant, and maintainable codebase suitable for a high-profile brand launch.
