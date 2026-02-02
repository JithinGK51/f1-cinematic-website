'use client'

import { useLayoutEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'
import { motion } from 'framer-motion'

/**
 * Loading Screen Component
 * 
 * Premium animated loader with:
 * - Rotating logo with dual rings
 * - Progress bar with percentage
 * - Sequential animation timeline
 * - Smooth fade-out transition
 * 
 * Animation Sequence:
 * 1. Logo: Scale + rotation + fade in
 * 2. Text: Fade in from below
 * 3. Progress: Animate from 0 to 100%
 * 4. Exit: Fade out all elements
 * 5. Overlay: Scale and fade out
 */
export default function LoadingScreen() {
  // Component state
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  
  // Ref for timeline cleanup
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    /**
     * Create GSAP Timeline for sequential animations
     * 
     * Timeline allows chaining animations with precise timing
     * Each animation is added to the timeline in sequence
     */
    const tl = gsap.timeline()
    timelineRef.current = tl

    /**
     * ANIMATION 1: Logo Entrance
     * 
     * Strategy: Dramatic reveal with rotation
     * - Starts at scale 0 (invisible)
     * - Rotates 360 degrees during scale
     * - Uses back.out easing for bounce effect
     * 
     * Visual Effect: Logo "spins in" with authority
     */
    tl.to('.loader-logo', {
      scale: 1,                      // Scale to full size
      opacity: 1,                    // Fade to visible
      rotation: 360,                 // Full rotation
      duration: 1,                   // 1 second animation
      ease: 'back.out(1.7)',         // Bounce-back easing (1.7 overshoot)
    })

    /**
     * ANIMATION 2: Text Entrance
     * 
     * Strategy: Fade in from below
     * - Starts 10px below (translate-y-10)
     * - Fades in simultaneously
     * - Overlaps with logo animation (-=0.5)
     * 
     * Timing: '-=0.5' means start 0.5s before previous animation ends
     */
    tl.to('.loader-text', {
      opacity: 1,                    // Fade to visible
      y: 0,                          // Move to final position
      duration: 0.8,                 // 0.8 second animation
      ease: 'power3.out',            // Smooth deceleration
    }, '-=0.5') // Start 0.5s before logo animation ends

    /**
     * ANIMATION 3: Progress Bar
     * 
     * Strategy: Animate progress from 0 to 100%
     * - Uses object property animation
     * - onUpdate callback updates React state
     * - Smooth easing for natural feel
     * 
     * Technical: Animated object property allows precise control
     */
    tl.to({ progress: 0 }, {
      progress: 100,                  // Target value
      duration: 2,                   // 2 second animation
      ease: 'power2.inOut',          // Smooth acceleration/deceleration
      // onUpdate runs every frame
      onUpdate: function() {
        // Get current progress value from animated object
        const currentProgress = (this.targets()[0] as { progress: number }).progress
        setProgress(currentProgress) // Update React state
      },
    })

    /**
     * ANIMATION 4: Text Fade Out
     * 
     * Strategy: Fade out before overlay
     * - Moves up slightly while fading
     * - Quick animation (0.5s)
     */
    tl.to('.loader-text', {
      opacity: 0,                    // Fade to transparent
      y: -20,                        // Move up 20px
      duration: 0.5,                 // Quick fade
    })

    /**
     * ANIMATION 5: Logo Fade Out
     * 
     * Strategy: Scale down while fading
     * - Scales to 80% while fading
     * - Overlaps with text fade (-=0.3)
     */
    tl.to('.loader-logo', {
      scale: 0.8,                    // Scale down to 80%
      opacity: 0,                    // Fade out
      duration: 0.5,                 // 0.5 second animation
    }, '-=0.3') // Start 0.3s before text fade ends

    /**
     * ANIMATION 6: Overlay Exit
     * 
     * Strategy: Scale and fade for smooth transition
     * - Scales to 110% (slight zoom)
     * - Fades to transparent
     * - onComplete removes component from DOM
     * 
     * Visual Effect: Smooth "zoom out" transition
     */
    tl.to('.loader-overlay', {
      opacity: 0,                    // Fade to transparent
      scale: 1.1,                    // Scale to 110%
      duration: 0.8,                 // 0.8 second animation
      ease: 'power2.inOut',          // Smooth easing
      // Remove component when animation completes
      onComplete: () => {
        setIsLoading(false)
      },
    })

    // Cleanup: Kill timeline if component unmounts early
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill()
      }
    }
  }, []) // Empty deps: only run once on mount

  if (!isLoading) return null

  return (
    <div className="loader-overlay fixed inset-0 z-[9999] flex items-center justify-center bg-f1-dark">
      <div className="relative w-full max-w-md px-8">
        {/* Animated Logo */}
        <motion.div
          className="loader-logo mb-8 opacity-0 scale-0"
          initial={{ scale: 0, opacity: 0 }}
        >
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 border-4 border-f1-accent rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
            <div className="absolute inset-2 border-4 border-f1-red rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-f1-accent glow-text">F1</span>
            </div>
          </div>
        </motion.div>

        {/* Loading Text */}
        <div className="loader-text opacity-0 translate-y-10">
          <h2 className="text-4xl font-display font-bold text-f1-accent mb-6 text-center glow-text">
            INITIALIZING
          </h2>
          
          {/* Progress Bar */}
          <div className="relative h-2 bg-f1-gray rounded-full overflow-hidden glass">
            <motion.div
              className="loader-progress h-full bg-gradient-to-r from-f1-accent via-f1-red to-f1-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-white">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
