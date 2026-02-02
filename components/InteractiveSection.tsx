'use client'

import { useLayoutEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

/**
 * Interactive Section Component
 * 
 * Features interactive elements with click-and-hold mechanics:
 * - Scroll-triggered section entrance
 * - Parallax card animations
 * - Click-and-hold button with progress indicator
 * - KPR-inspired interaction pattern
 * 
 * Animation Strategy:
 * 1. Section: Fades in from below on scroll
 * 2. Cards: Individual parallax effects per card
 * 3. Hold Button: Progress-based interaction with visual feedback
 */
export default function InteractiveSection() {
  // DOM references
  const sectionRef = useRef<HTMLElement>(null)
  
  // Interactive state for hold button
  const [isHolding, setIsHolding] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)
  const holdIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useLayoutEffect(() => {
    // Validate ref exists
    if (!sectionRef.current) {
      return
    }

    // Create scoped animation context
    const ctx = gsap.context(() => {
      /**
       * ANIMATION 1: Section Entrance
       * 
       * Strategy: Fade in from below as section enters viewport
       * - Starts 100px below and invisible
       * - Smooth deceleration easing
       * - Triggers at 80% viewport for early reveal
       */
      gsap.from(sectionRef.current, {
        y: 100,                     // Start 100px below
        opacity: 0,                // Start invisible
        duration: 1.2,             // 1.2 second animation
        ease: 'power3.out',        // Smooth deceleration
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',         // Trigger when top hits 80% of viewport
        },
        immediateRender: false,
      })

      /**
       * ANIMATION 2: Card Parallax Effects
       * 
       * Strategy: Each card moves independently on scroll
       * - Cards move up 30px as they scroll through viewport
       * - Scroll-linked for smooth parallax
       * - Individual triggers for each card
       * 
       * Visual Effect: Cards appear to float independently
       */
      const cards = sectionRef.current?.querySelectorAll<HTMLElement>('.interactive-card')
      
      if (cards && cards.length > 0) {
        cards.forEach((card, index) => {
          gsap.to(card, {
            y: -30,                 // Move up 30px
            scrollTrigger: {
              trigger: card,       // Watch this specific card
              start: 'top 85%',    // Start when card top hits 85%
              end: 'bottom 15%',   // End when card bottom hits 15%
              scrub: 1,            // Smooth scroll-link
            },
            ease: 'none',          // Linear for scroll-linked
            force3D: true,         // GPU acceleration
          })
        })
      }
    }, sectionRef)

    // Cleanup
    return () => {
      ctx.revert()
      // Clear any running intervals
      if (holdIntervalRef.current) {
        clearInterval(holdIntervalRef.current)
      }
    }
  }, [])

  /**
   * Handle Mouse Down (Start Hold)
   * 
   * Strategy: Progress-based interaction
   * - Increments progress every 20ms (50fps)
   * - 2% per frame = 1 second to complete (100% / 2% * 20ms)
   * - Triggers completion animation at 100%
   * 
   * Visual Feedback: Progress bar fills, button scales on completion
   */
  const handleMouseDown = useCallback(() => {
    setIsHolding(true)
    let progress = 0
    
    // Clear any existing interval
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current)
    }
    
    // Start progress interval
    holdIntervalRef.current = setInterval(() => {
      progress += 2 // Increment by 2% per frame
      
      if (progress >= 100) {
        progress = 100
        // Clear interval when complete
        if (holdIntervalRef.current) {
          clearInterval(holdIntervalRef.current)
          holdIntervalRef.current = null
        }
        
        /**
         * Completion Animation
         * 
         * Strategy: Scale pulse to indicate success
         * - Scales to 1.2x (20% larger)
         * - Yoyo: returns to original size
         * - Repeat: 1 (plays forward and back once)
         * 
         * Visual Effect: Button "pulses" to confirm activation
         */
        gsap.to('.hold-complete', {
          scale: 1.2,               // Scale up 20%
          duration: 0.3,            // 0.3 second animation
          yoyo: true,               // Return to original
          repeat: 1,                // Play forward and back once
          ease: 'power2.inOut',     // Smooth acceleration/deceleration
        })
      }
      
      setHoldProgress(progress)
    }, 20) // Update every 20ms (50fps)
  }, [])

  /**
   * Handle Mouse Up (End Hold)
   * 
   * Strategy: Reset progress and cleanup
   * - Clears interval to stop progress
   * - Resets progress to 0
   * - Updates holding state
   */
  const handleMouseUp = useCallback(() => {
    setIsHolding(false)
    
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current)
      holdIntervalRef.current = null
    }
    
    setHoldProgress(0)
  }, [])

  /**
   * Handle Mouse Leave (Cancel Hold)
   * 
   * Same as mouse up - prevents progress if cursor leaves button
   */
  const handleMouseLeave = useCallback(() => {
    handleMouseUp()
  }, [handleMouseUp])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section-parallax relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-f1-dark via-f1-gray to-f1-dark py-20"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-4">
            <span className="text-gradient">INTERACTIVE</span>{' '}
            <span className="text-white">EXPERIENCE</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Engage with the future. Click, hold, and explore.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: 'Precision',
              description: 'Every detail matters in the pursuit of perfection.',
              color: 'from-f1-accent to-f1-purple',
            },
            {
              title: 'Innovation',
              description: 'Pushing boundaries with cutting-edge technology.',
              color: 'from-f1-purple to-f1-accent',
            },
            {
              title: 'Excellence',
              description: 'Where passion meets performance at the highest level.',
              color: 'from-f1-accent to-f1-red',
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              className="interactive-card group relative p-8 glass rounded-lg border border-f1-light-gray hover:border-f1-accent transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${card.color} rounded-lg`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.2 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold text-white mb-4">
                  {card.title}
                </h3>
                <p className="text-gray-400">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Click and Hold Interaction */}
        <motion.div
          className="max-w-md mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <p className="text-gray-400 mb-6">Hold to activate</p>
          <motion.button
            type="button"
            aria-label={holdProgress === 100 ? 'Activated' : 'Hold to activate'}
            aria-pressed={holdProgress === 100}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleMouseDown()
                setTimeout(() => handleMouseUp(), 2000)
              }
            }}
            className="hold-complete relative w-full h-16 sm:h-20 glass border-2 border-f1-accent rounded-lg overflow-hidden group hover:border-f1-purple transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-f1-accent focus:ring-offset-2 focus:ring-offset-f1-gray"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={holdProgress === 100 ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-f1-accent to-f1-purple"
              initial={{ width: 0 }}
              animate={{ width: `${holdProgress}%` }}
              transition={{ duration: 0.1 }}
            />
            <motion.span
              className="relative z-10 text-xl font-display font-bold text-white"
              animate={holdProgress === 100 ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {holdProgress === 100 ? 'ACTIVATED!' : 'HOLD ME'}
            </motion.span>
          </motion.button>
          {holdProgress > 0 && holdProgress < 100 && (
            <motion.p
              className="text-f1-accent mt-4 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {holdProgress}%
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
