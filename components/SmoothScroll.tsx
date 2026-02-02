'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * SmoothScroll Component
 * 
 * Wrapper component that provides smooth scrolling via Lenis:
 * - Smooth wheel scrolling
 * - GSAP ScrollTrigger integration
 * - Ticker synchronization for performance
 * 
 * Technical Implementation:
 * - Lenis handles smooth scroll physics
 * - GSAP ticker syncs with Lenis for optimal performance
 * - ScrollTrigger updates on every scroll event
 * 
 * Performance: Uses requestAnimationFrame for 60fps scrolling
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Store Lenis instance for cleanup
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    /**
     * Initialize Lenis Smooth Scroll
     * 
     * Configuration:
     * - duration: 1.2s scroll duration (smooth but responsive)
     * - easing: Custom exponential easing function
     * - smoothWheel: Enable smooth mouse wheel scrolling
     * - smoothTouch: Disabled (native touch feels better)
     * - infinite: false (don't loop scroll)
     */
    const lenis = new Lenis({
      duration: 1.2, // Scroll animation duration
      // Custom easing: exponential decay for natural feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical', // Vertical scrolling only
      gestureOrientation: 'vertical', // Vertical gestures
      smoothWheel: true, // Enable smooth mouse wheel
      wheelMultiplier: 1, // Wheel scroll multiplier
      smoothTouch: false, // Disable smooth touch (native feels better)
      touchMultiplier: 2, // Touch scroll multiplier
      infinite: false, // Don't loop scroll
    })

    lenisRef.current = lenis

    /**
     * RequestAnimationFrame Loop
     * 
     * Strategy: Continuous animation loop
     * - Calls lenis.raf() every frame
     * - Recursively requests next frame
     * - Ensures smooth 60fps scrolling
     * 
     * Technical: RAF provides optimal timing for animations
     */
    function raf(time: number) {
      lenis.raf(time) // Update Lenis scroll position
      requestAnimationFrame(raf) // Schedule next frame
    }

    // Start animation loop
    requestAnimationFrame(raf)

    /**
     * GSAP ScrollTrigger Integration
     * 
     * Strategy: Update ScrollTrigger on every scroll
     * - Lenis scroll events trigger ScrollTrigger updates
     * - Ensures scroll-driven animations stay in sync
     * 
     * Critical: Without this, ScrollTrigger animations lag behind scroll
     */
    lenis.on('scroll', () => {
      ScrollTrigger.update() // Update all ScrollTrigger instances
    })

    /**
     * GSAP Ticker Synchronization
     * 
     * Strategy: Sync Lenis with GSAP ticker
     * - GSAP ticker provides unified timing
     * - Converts time to milliseconds for Lenis
     * - Disables lag smoothing for precise timing
     * 
     * Performance: Unified ticker prevents timing conflicts
     */
    const syncLenis = (time: number) => {
      // Convert GSAP time (seconds) to milliseconds
      lenis.raf(time * 1000)
    }
    
    // Add sync function to GSAP ticker
    gsap.ticker.add(syncLenis)
    // Disable lag smoothing for precise timing
    gsap.ticker.lagSmoothing(0)

    /**
     * Cleanup Function
     * 
     * Removes all event listeners and stops animations:
     * - Destroys Lenis instance
     * - Removes GSAP ticker callback
     * - Prevents memory leaks
     */
    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy()
      }
      gsap.ticker.remove(syncLenis)
    }
  }, []) // Empty deps: only initialize once

  return <>{children}</>
}
