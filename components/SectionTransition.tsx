'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * SectionTransition Props Interface
 */
interface SectionTransitionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

/**
 * SectionTransition Component
 * 
 * Wrapper component that adds cinematic transitions between sections:
 * - Fade-in animation on scroll
 * - Parallax effect for depth
 * - Gradient dividers for visual separation
 * 
 * Animation Strategy:
 * 1. Entry: Content fades in from below as section enters viewport
 * 2. Parallax: Content moves slower than scroll for depth effect
 * 3. Dividers: Visual separation between sections
 * 
 * Usage: Wrap any section component for consistent transitions
 */
export default function SectionTransition({
  children,
  className = '',
  id,
}: SectionTransitionProps) {
  // DOM references for animations
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    // Validate refs exist
    if (!sectionRef.current || !contentRef.current) {
      return
    }

    // Create scoped animation context
    const ctx = gsap.context(() => {
      /**
       * ANIMATION 1: Content Fade-In
       * 
       * Strategy: Scroll-triggered reveal
       * - Content starts 100px below and invisible
       * - Fades in and moves up as user scrolls
       * - Scroll-linked (scrub: 1) for smooth scroll connection
       * 
       * Trigger Points:
       * - Start: When section top hits 85% of viewport
       * - End: When section top hits 50% of viewport
       * 
       * Visual Effect: Content "rises" into view as user scrolls
       */
      gsap.from(contentRef.current, {
        opacity: 0,                // Start invisible
        y: 100,                    // Start 100px below
        duration: 1.5,             // 1.5 second animation
        ease: 'power3.out',        // Smooth deceleration
        scrollTrigger: {
          trigger: sectionRef.current, // Watch this section
          start: 'top 85%',            // Start trigger point
          end: 'top 50%',              // End trigger point
          scrub: 1,                    // Scroll-linked (1s lag for smoothness)
        },
        immediateRender: false,    // Don't render initial state
      })

      /**
       * ANIMATION 2: Parallax Effect
       * 
       * Strategy: Content moves slower than scroll
       * - Moves up 50px while section scrolls through viewport
       * - Slower scrub (1.5s) creates more pronounced parallax
       * - Creates illusion of depth
       * 
       * Trigger Range:
       * - Start: When section enters viewport (top bottom)
       * - End: When section leaves viewport (bottom top)
       * 
       * Visual Effect: Content appears to move independently, creating depth
       */
      gsap.to(contentRef.current, {
        y: -50,                    // Move up 50px
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',     // When section top enters viewport bottom
          end: 'bottom top',       // When section bottom leaves viewport top
          scrub: 1.5,              // Slower scroll-link for more parallax
        },
        ease: 'none',             // Linear for scroll-linked
        force3D: true,             // Force GPU acceleration
      })
    }, sectionRef)

    // Cleanup on unmount
    return () => {
      ctx.revert()
    }
  }, []) // Empty deps: only run once

  // JSX Return Statement - Must be at top level of component function
  // This return statement renders the section with cinematic dividers
  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section-parallax relative ${className}`}
    >
      {/* 
        Top Divider: Gradient line separating sections
        Creates visual break and cinematic feel
      */}
      <div 
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-f1-accent to-transparent opacity-50"
        aria-hidden="true"
      />
      
      {/* 
        Content Wrapper: Contains section content
        This element receives the parallax and fade animations
      */}
      <div ref={contentRef} className="relative z-10">
        {children}
      </div>

      {/* 
        Bottom Divider: Matching gradient line at bottom
        Creates symmetrical visual separation
      */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-f1-accent to-transparent opacity-50"
        aria-hidden="true"
      />
    </section>
  )
}
