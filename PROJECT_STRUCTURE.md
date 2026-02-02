# Complete Project Structure

This document provides a comprehensive overview of the F1 Cinematic Website project structure.

```
f1-cinematic-website/
│
├── app/                                    # Next.js App Router Directory
│   ├── layout.tsx                         # Root layout with fonts, providers, SEO
│   ├── page.tsx                           # Main page with lazy-loaded sections
│   └── globals.css                        # Global styles, utilities, animations
│
├── components/                             # React Components
│   ├── ui/                                # Shadcn/ui Base Components
│   │   └── button.tsx                     # Reusable button component
│   │
│   ├── AboutSection.tsx                   # About/Story section with timeline
│   ├── ContactSection.tsx                 # Contact form and CTA section
│   ├── CustomCursor.tsx                   # Custom cursor with hover detection
│   ├── Footer.tsx                         # Footer with immersive reveal animation
│   ├── GallerySection.tsx                 # Media gallery with parallax images
│   ├── Hero.tsx                          # Full-screen hero section
│   ├── InteractiveSection.tsx            # Interactive elements (click-and-hold)
│   ├── LoadingScreen.tsx                 # Animated loader with progress bar
│   ├── Navigation.tsx                    # Sticky navigation with glassmorphism
│   ├── NoiseTexture.tsx                  # Noise texture overlay component
│   ├── SectionTransition.tsx             # Cinematic transitions between sections
│   ├── SmoothScroll.tsx                  # Lenis smooth scroll wrapper
│   ├── SpeedSection.tsx                  # Speed showcase with animated counter
│   ├── StatsSection.tsx                  # Animated statistics cards
│   ├── ThreeBackground.tsx               # 3D WebGL background (Three.js)
│   └── TimelineSection.tsx               # Horizontal scroll timeline
│
├── lib/                                   # Utility Functions & Helpers
│   ├── accessibility.ts                  # Accessibility utilities (keyboard nav, ARIA)
│   ├── responsive.ts                     # Responsive design utilities
│   └── utils.ts                          # General utilities (cn function for Tailwind)
│
├── public/                                # Static Assets
│   ├── favicon.ico                        # Site favicon
│   └── og-image.jpg                      # Open Graph image (1200x630)
│
├── .env.example                          # Environment variables template
├── .gitignore                            # Git ignore rules
├── components.json                        # Shadcn/ui configuration
├── next.config.js                         # Next.js configuration
├── package.json                           # Dependencies and scripts
├── postcss.config.js                      # PostCSS configuration
├── tailwind.config.js                     # Tailwind CSS configuration
├── tsconfig.json                          # TypeScript configuration
├── vercel.json                            # Vercel deployment configuration
│
├── README.md                              # Main project documentation
├── DEPLOYMENT.md                          # Vercel deployment guide
├── SETUP.md                               # Detailed setup instructions
└── PROJECT_STRUCTURE.md                   # This file
```

## 📂 Directory Details

### `/app`

Next.js 14 App Router directory containing:

- **layout.tsx**: Root layout with:
  - Font loading (Inter, Orbitron)
  - SEO metadata
  - Global providers (SmoothScroll, CustomCursor, NoiseTexture)
  - Skip to main content link

- **page.tsx**: Main page component with:
  - Lazy-loaded sections
  - GSAP ScrollTrigger setup
  - Three.js background
  - Suspense boundaries

- **globals.css**: Global styles including:
  - Tailwind directives
  - CSS variables (Shadcn/ui, custom colors)
  - Utility classes (glassmorphism, gradients)
  - Animations (keyframes)
  - Accessibility styles

### `/components`

All React components organized by functionality:

#### UI Components (`/ui`)
- Base components from Shadcn/ui
- Reusable, accessible components

#### Section Components
- **Hero**: Full-screen landing section
- **AboutSection**: Story and company timeline
- **TimelineSection**: Horizontal scroll experience
- **GallerySection**: Media gallery with parallax
- **StatsSection**: Animated statistics
- **ContactSection**: Contact form and CTA
- **Footer**: Site footer with reveal animation

#### Utility Components
- **Navigation**: Sticky navigation bar
- **LoadingScreen**: Initial loader
- **CustomCursor**: Custom cursor implementation
- **SmoothScroll**: Lenis integration
- **SectionTransition**: Section dividers
- **NoiseTexture**: Texture overlay
- **ThreeBackground**: 3D WebGL scene

### `/lib`

Utility functions and helpers:

- **accessibility.ts**: Keyboard navigation, ARIA helpers, focus management
- **responsive.ts**: Breakpoint utilities, responsive class helpers
- **utils.ts**: General utilities (cn function for Tailwind class merging)

### `/public`

Static assets served at root:

- **favicon.ico**: Browser favicon
- **og-image.jpg**: Open Graph image for social sharing

## 🔧 Configuration Files

### `next.config.js`
Next.js configuration:
- React strict mode
- SWC minification
- Security headers (optional)

### `tailwind.config.js`
Tailwind CSS configuration:
- Custom color palette (F1 theme)
- Custom fonts
- Animation keyframes
- Shadcn/ui theme integration

### `tsconfig.json`
TypeScript configuration:
- Path aliases (`@/*`)
- Strict mode
- Next.js plugin

### `components.json`
Shadcn/ui configuration:
- Component paths
- Style configuration
- TypeScript settings

### `vercel.json`
Vercel deployment configuration:
- Build commands
- Security headers
- Region settings

## 📦 Dependencies

### Production Dependencies

**Core:**
- `next`: Next.js framework
- `react`: React library
- `react-dom`: React DOM renderer

**Animation:**
- `gsap`: GSAP animation library
- `framer-motion`: React animation library
- `lenis`: Smooth scrolling

**3D Graphics:**
- `three`: Three.js 3D library
- `@react-three/fiber`: React renderer for Three.js
- `@react-three/drei`: Three.js helpers

**UI:**
- `@radix-ui/react-slot`: Radix UI primitives
- `class-variance-authority`: Component variants
- `clsx`: Class name utility
- `tailwind-merge`: Tailwind class merging
- `lucide-react`: Icon library

### Development Dependencies

- `typescript`: TypeScript compiler
- `@types/*`: TypeScript type definitions
- `tailwindcss`: Tailwind CSS
- `postcss`: PostCSS processor
- `autoprefixer`: CSS autoprefixer
- `eslint`: Linter
- `eslint-config-next`: Next.js ESLint config

## 🎨 Styling Architecture

### Tailwind CSS
- Utility-first CSS framework
- Custom theme with F1 colors
- Responsive breakpoints
- Custom animations

### CSS Variables
- Shadcn/ui theme variables
- Custom color palette
- Font family variables

### Utility Classes
- `.glass`: Glassmorphism effect
- `.glow-text`: Text glow effect
- `.text-gradient`: Gradient text
- `.grid-pattern`: Grid background

## 🎬 Animation Architecture

### GSAP
- ScrollTrigger for scroll-driven animations
- Timeline for complex sequences
- Context for scoped animations
- Proper cleanup with `ctx.revert()`

### Framer Motion
- Micro-interactions (hover, tap)
- Component animations
- Layout animations
- Gesture recognition

### Three.js
- React Three Fiber for React integration
- Particle systems
- Speed lines
- Optimized rendering

## 🔐 Environment Variables

See `.env.example` for required variables:
- `NEXT_PUBLIC_SITE_URL`: Public site URL
- `GOOGLE_VERIFICATION`: Google Search Console code

## 📝 Scripts

- `npm run dev`: Development server
- `npm run build`: Production build
- `npm start`: Production server
- `npm run lint`: Run ESLint

## 🚀 Deployment

See `DEPLOYMENT.md` for detailed Vercel deployment instructions.

---

This structure follows Next.js 14 App Router best practices and modern React patterns.
