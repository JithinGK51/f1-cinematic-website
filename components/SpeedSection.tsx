'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Speed Section Component
 * 
 * Showcases speed statistics with animated counter and parallax effects:
 * - Animated counter from 0 to 350 km/h on scroll
 * - Content slides in from left
 * - Background elements parallax on scroll
 * 
 * Animation Strategy:
 * 1. Counter: Scroll-triggered number animation with onUpdate callback
 * 2. Content: Slide-in from left with fade
 * 3. Parallax: Background elements move slower than scroll
 */
export default function SpeedSection() {
  // DOM references for animations
  const sectionRef = useRef<HTMLElement>(null)
  const numberRef = useRef<HTMLSpanElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    // Validate all refs exist before animating
    if (!sectionRef.current || !numberRef.current || !contentRef.current) {
      return
    }

    // Create scoped animation context
    const ctx = gsap.context(() => {
      /**
       * ANIMATION 1: Speed Counter (0 to 350 km/h)
       * 
       * Strategy: Animated number counter triggered by scroll
       * - Uses object property animation (not DOM property)
       * - onUpdate callback updates DOM text content
       * - Smooth easing for natural acceleration feel
       * 
       * Technical Details:
       * - Animated object property allows precise control
       * - Math.round() ensures whole numbers
       * - ScrollTrigger ensures animation starts when section is visible
       * 
       * Visual Effect: Number counts up dramatically as user scrolls
       */
      const speedNumber = { value: 0 } // Mutable object for animation
      
      gsap.to(speedNumber, {
        value: 350,                    // Target value (350 km/h)
        duration: 2,                   // 2 second animation
        ease: 'power2.out',            // Smooth deceleration
        scrollTrigger: {
          trigger: sectionRef.current, // Watch this section
          start: 'top 80%',            // Start when top hits 80% of viewport
          // onUpdate runs every frame during animation
          onUpdate: () => {
            // Safely update text content with rounded value
            if (numberRef.current) {
              numberRef.current.textContent = Math.round(speedNumber.value).toString()
            }
          },
          // Optional: Uncomment for debugging
          // markers: true,
        },
      })

      /**
       * ANIMATION 2: Content Slide-In
       * 
       * Strategy: Content enters from left side
       * - Starts 100px to the left
       * - Fades in simultaneously
       * - Triggers at same scroll point as counter
       * 
       * Visual Effect: Content "drives in" from the side
       */
      gsap.from(contentRef.current, {
        x: -100,                       // Start 100px left
        opacity: 0,                    // Start invisible
        duration: 1.2,                 // 1.2 second animation
        ease: 'power3.out',            // Smooth deceleration
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',            // Same trigger as counter
        },
        immediateRender: false,        // Don't render initial state
      })

      /**
       * ANIMATION 3: Background Parallax
       * 
       * Strategy: Background elements move slower than scroll
       * - Moves up 100px while section scrolls
       * - Scroll-linked (scrub: 1) for smooth parallax
       * - Creates depth illusion
       * 
       * Visual Effect: Background appears to move slower, creating depth
       * Performance: Uses transform (GPU accelerated)
       */
      gsap.to('.speed-bg-element', {
        y: -100,                       // Move up 100px
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',         // Start when section enters viewport
          end: 'bottom top',            // End when section leaves viewport
          scrub: 1,                    // Smooth scroll-linked (1s lag)
        },
        ease: 'none',                  // Linear for scroll-linked
        force3D: true,                 // Force GPU acceleration
      })
    }, sectionRef)

    // Cleanup on unmount
    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-f1-gray"
    >
      {/* Background Elements */}
      <div className="speed-bg-element absolute inset-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-f1-accent opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-f1-purple opacity-10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Speed Number */}
          <div className="text-center md:text-left">
            <div className="mb-4">
              <span className="text-6xl md:text-8xl font-display font-bold text-f1-accent glow-text">
                <span ref={numberRef}>0</span>
              </span>
              <span className="text-4xl md:text-6xl font-display text-gray-400 ml-2">
                KM/H
              </span>
            </div>
            <p className="text-xl text-gray-400">Top Speed Achieved</p>
          </div>

          {/* Content */}
          <div ref={contentRef} className="opacity-0">
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="text-white">PURE</span>{' '}
              <span className="text-gradient">VELOCITY</span>
            </h2>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              Every second counts. Every curve matters. Experience the raw power
              and precision of Formula 1 engineering, where speed is not just a
              number—it's an art form.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-f1-accent rounded-full glow-accent"></div>
                <span className="text-gray-300">Aerodynamic Excellence</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-f1-accent rounded-full glow-accent"></div>
                <span className="text-gray-300">Precision Engineering</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-f1-accent rounded-full glow-accent"></div>
                <span className="text-gray-300">Cutting-Edge Technology</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
