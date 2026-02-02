'use client'

import { useLayoutEffect, useRef, useMemo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

/**
 * Hero Section Component
 * 
 * Premium full-screen hero section with cinematic animations:
 * - Staggered entry animations for title, subtitle, and CTA
 * - Parallax scroll effect on title
 * - Continuous speed lines animation
 * - Micro-interactions on buttons
 * 
 * Animation Strategy:
 * 1. Entry: Sequential fade-in with upward motion (staggered delays)
 * 2. Scroll: Parallax fade-out of title as user scrolls
 * 3. Continuous: Speed lines loop infinitely for motion feel
 */
export default function Hero() {
  // DOM element references for GSAP animations
  const heroRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const speedLinesRef = useRef<HTMLDivElement>(null)

  // Memoize speed lines array to prevent recreation on re-renders
  // This ensures stable animation references
  const speedLines = useMemo(() => Array.from({ length: 5 }, (_, i) => ({
    id: `speed-line-${i}`,
    top: `${20 + i * 15}%`,
  })), [])

  // useLayoutEffect ensures DOM is ready before animations run
  // This prevents flash of unstyled content and animation glitches
  useLayoutEffect(() => {
    // Early return if refs are not mounted
    if (!heroRef.current || !titleRef.current || !subtitleRef.current || !ctaRef.current) {
      return
    }

    // Create scoped animation context for proper cleanup
    // All animations within this context are automatically cleaned up
    const ctx = gsap.context(() => {
      /**
       * ANIMATION SEQUENCE 1: Title Entry
       * 
       * Strategy: Dramatic reveal from below with fade-in
       * - Starts 100px below final position
       * - Fades in from 0 to 1 opacity
       * - Uses power4.out easing for smooth deceleration
       * - 0.3s delay allows page to settle
       * 
       * Visual Effect: Title "rises" into view with authority
       */
      gsap.from(titleRef.current, {
        y: 100,                    // Start 100px below
        opacity: 0,                // Start invisible
        duration: 1.2,             // 1.2 second animation
        ease: 'power4.out',        // Smooth deceleration curve
        delay: 0.3,                // Wait 0.3s after mount
        // will-change hint for browser optimization
        immediateRender: false,    // Don't render initial state
      })

      /**
       * ANIMATION SEQUENCE 2: Subtitle Entry
       * 
       * Strategy: Subtle reveal after title
       * - Smaller movement (50px) for less dramatic effect
       * - Shorter duration for quicker reveal
       * - power3.out for slightly faster deceleration
       * - 0.6s delay creates sequential reveal pattern
       * 
       * Visual Effect: Subtitle follows title naturally
       */
      gsap.from(subtitleRef.current, {
        y: 50,                     // Smaller movement than title
        opacity: 0,
        duration: 1,               // Faster than title
        ease: 'power3.out',        // Slightly faster curve
        delay: 0.6,                // Starts after title begins
        immediateRender: false,
      })

      /**
       * ANIMATION SEQUENCE 3: CTA Buttons Entry
       * 
       * Strategy: Final reveal for call-to-action
       * - Smallest movement (30px) for subtlety
       * - Fastest animation (0.8s) for urgency
       * - power2.out for quick, confident motion
       * - 0.9s delay ensures title and subtitle are visible
       * 
       * Visual Effect: Buttons appear as final call-to-action
       */
      gsap.from(ctaRef.current, {
        y: 30,                     // Minimal movement
        opacity: 0,
        duration: 0.8,             // Quick reveal
        ease: 'power2.out',        // Fast, confident curve
        delay: 0.9,                // After subtitle
        immediateRender: false,
      })

      /**
       * ANIMATION SEQUENCE 4: Parallax Scroll Effect
       * 
       * Strategy: Title fades out as user scrolls down
       * - Scroll-linked animation (scrub: 1)
       * - Moves up 100px while fading out
       * - Triggers when hero section scrolls past viewport
       * 
       * Visual Effect: Smooth transition to next section
       * Technical: Uses ScrollTrigger for scroll-driven animation
       */
      gsap.to(titleRef.current, {
        y: -100,                   // Move up 100px
        opacity: 0,                // Fade to transparent
        scrollTrigger: {
          trigger: heroRef.current, // Watch hero section
          start: 'top top',        // When top of hero hits top of viewport
          end: 'bottom top',       // When bottom of hero hits top of viewport
          scrub: 1,                // Smooth scroll-linked animation (1s lag)
          // Markers: true,        // Uncomment for debugging
        },
        ease: 'none',              // Linear for scroll-linked
      })

      /**
       * ANIMATION SEQUENCE 5: Speed Lines Continuous Loop
       * 
       * Strategy: Infinite horizontal movement for speed feel
       * - Animates all .speed-line elements
       * - Moves from left (-100%) to right (100%)
       * - Infinite repeat for continuous motion
       * - Staggered start times create wave effect
       * 
       * Visual Effect: Constant motion suggesting speed
       * Performance: Uses transform (GPU accelerated)
       */
      gsap.to('.speed-line', {
        x: '100%',                 // Move to right edge
        duration: 2,               // 2 seconds per cycle
        repeat: -1,                 // Infinite repeat
        ease: 'none',              // Constant speed (no easing)
        stagger: {
          amount: 0.2,             // 0.2s between each line
          from: 'start',           // Stagger from first element
        },
        // Force hardware acceleration
        force3D: true,
      })
    }, heroRef) // Scope all animations to heroRef container

    // Cleanup: Revert all GSAP animations when component unmounts
    // This prevents memory leaks and animation conflicts
    return () => {
      ctx.revert()
    }
  }, []) // Empty deps: only run once on mount

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Hero section"
      className="relative h-screen flex items-center justify-center overflow-hidden grid-pattern"
    >
      {/* Speed Lines Background */}
      {/* 
        Speed lines create motion feel through continuous horizontal animation
        Each line is positioned at different vertical positions
        GSAP animates them horizontally in a staggered loop
      */}
      <div 
        ref={speedLinesRef} 
        className="absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {speedLines.map((line) => (
          <div
            key={line.id}
            className="speed-line absolute w-full h-px bg-gradient-to-r from-transparent via-f1-accent to-transparent opacity-20"
            style={{
              top: line.top,
              left: '-100%', // Start off-screen left
            }}
          />
        ))}
      </div>

      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-f1-dark via-f1-gray to-f1-dark opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,6,0,0.15),transparent_50%)]"></div>

      {/* Content */}
      <div id="main-content" className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto">
        <h1
          ref={titleRef}
          className="text-5xl sm:text-7xl md:text-9xl font-display font-bold mb-4 sm:mb-6 opacity-0"
        >
          <span className="text-gradient">SPEED</span>
          <br />
          <span className="text-white">REDEFINED</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto opacity-0 px-4"
        >
          Experience the future of motion. Where precision meets passion, and
          every moment is a masterpiece of engineering excellence.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center opacity-0 px-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="group relative overflow-hidden glow-accent w-full sm:w-auto"
              aria-label="Explore our content"
            >
              <span className="relative z-10">EXPLORE</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-f1-purple to-f1-accent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                aria-hidden="true"
              />
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="w-full sm:w-auto"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              aria-label="Watch our video reel"
            >
              WATCH REEL
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to next section"
        className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 focus:outline-none focus:ring-2 focus:ring-f1-accent focus:ring-offset-2 focus:ring-offset-f1-dark rounded-full"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
          }
        }}
      >
        <div className="w-6 h-10 border-2 border-f1-accent rounded-full flex justify-center" aria-hidden="true">
          <motion.div
            className="w-1 h-3 bg-f1-accent rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.a>
    </section>
  )
}
