'use client'

import { useLayoutEffect, useRef, useMemo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

/**
 * Stat Interface
 * Defines the structure for performance statistics
 */
interface Stat {
  label: string
  value: number
  suffix: string
  description: string
}

/**
 * Performance Statistics Data
 * 
 * Real F1-inspired performance metrics:
 * - Power Output: 1000 HP (typical F1 engine power)
 * - 0-100 KM/H: 2.5 seconds (F1 acceleration)
 * - G-Force: 6G (maximum cornering force)
 * - Efficiency: 50% (energy recovery system)
 */
const stats: ReadonlyArray<Stat> = [
  { label: 'Power Output', value: 1000, suffix: 'HP', description: 'Peak Performance' },
  { label: '0-100 KM/H', value: 2.5, suffix: 'S', description: 'Lightning Fast' },
  { label: 'G-Force', value: 6, suffix: 'G', description: 'Maximum Load' },
  { label: 'Efficiency', value: 50, suffix: '%', description: 'Energy Recovery' },
] as const

/**
 * Stats Section Component
 * 
 * Displays animated performance statistics with:
 * - Scroll-triggered number counters
 * - Staggered card entrance animations
 * - Hover effects with glassmorphism
 * 
 * Animation Strategy:
 * 1. Counter: Each stat counts from 0 to target value
 * 2. Entrance: Cards fade in with upward motion (staggered)
 * 3. Format: Numbers formatted based on suffix (%, S, or whole number)
 */
export default function StatsSection() {
  // DOM references
  const sectionRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  // Memoize stats array to prevent recreation
  const statsArray = useMemo(() => stats, [])

  useLayoutEffect(() => {
    // Validate refs exist
    if (!sectionRef.current || !statsRef.current) {
      return
    }

    // Wait for next frame to ensure DOM is fully laid out
    // This is critical for accurate element measurements
    requestAnimationFrame(() => {
      const ctx = gsap.context(() => {
        /**
         * Query all stat card elements
         * Using querySelectorAll returns NodeList, we'll validate each element
         */
        const statElements = statsRef.current?.querySelectorAll<HTMLElement>('.stat-item')
        
        // Validate elements exist
        if (!statElements || statElements.length === 0) {
          console.warn('StatsSection: No stat elements found')
          return
        }

        /**
         * ANIMATION LOOP: Process each stat card
         * 
         * For each stat card, we create two animations:
         * 1. Number counter animation (scroll-triggered)
         * 2. Card entrance animation (fade + slide up)
         */
        statElements.forEach((statElement, index) => {
          // Validate index is within bounds
          if (index >= statsArray.length) {
            return
          }

          const statData = statsArray[index]
          const valueElement = statElement.querySelector<HTMLElement>('.stat-value')
          
          // Validate value element exists
          if (!valueElement) {
            console.warn(`StatsSection: Value element not found for stat ${index}`)
            return
          }

          /**
           * ANIMATION 1: Number Counter
           * 
           * Strategy: Animate from 0 to target value
           * - Uses object property animation for smooth updates
           * - onUpdate callback formats and updates DOM
           * - Different formatting based on suffix
           * 
           * Formatting Logic:
           * - Percentage (%): Round to whole number
           * - Seconds (S): One decimal place (2.5s)
           * - Other: Whole number (1000 HP, 6 G)
           */
          const animatedValue = { value: 0 } // Mutable object for animation
          
          gsap.to(animatedValue, {
            value: statData.value,           // Target value
            duration: 2,                     // 2 second animation
            ease: 'power2.out',              // Smooth deceleration
            scrollTrigger: {
              trigger: statElement,           // Watch this specific card
              start: 'top 80%',              // Start when card top hits 80% of viewport
              // onUpdate runs every frame during animation
              onUpdate: () => {
                // Format number based on suffix type
                let formattedValue: string
                
                if (statData.suffix === '%') {
                  // Percentage: Round to whole number
                  formattedValue = Math.round(animatedValue.value).toString()
                } else if (statData.suffix === 'S') {
                  // Seconds: One decimal place (e.g., 2.5)
                  formattedValue = animatedValue.value.toFixed(1)
                } else {
                  // Other (HP, G): Whole number
                  formattedValue = Math.round(animatedValue.value).toString()
                }
                
                // Update DOM text content
                valueElement.textContent = formattedValue
              },
            },
          })

          /**
           * ANIMATION 2: Card Entrance
           * 
           * Strategy: Staggered fade-in with upward motion
           * - Each card animates independently
           * - Staggered delay creates wave effect
           * - Triggers slightly earlier than counter (85% vs 80%)
           * 
           * Visual Effect: Cards appear in sequence from bottom
           */
          gsap.from(statElement, {
            y: 50,                           // Start 50px below
            opacity: 0,                      // Start invisible
            duration: 0.8,                   // 0.8 second animation
            ease: 'power2.out',              // Smooth deceleration
            scrollTrigger: {
              trigger: statElement,
              start: 'top 85%',              // Slightly earlier trigger
            },
            delay: index * 0.1,              // Stagger: 0.1s between each card
            immediateRender: false,          // Don't render initial state
          })
        })
      }, sectionRef)

      // Cleanup function
      return () => {
        ctx.revert()
      }
    })
  }, [statsArray]) // Re-run if stats array changes

  return (
    <section
      ref={sectionRef}
      id="stats"
      aria-labelledby="stats-heading"
      className="section-parallax relative min-h-screen flex items-center justify-center overflow-hidden bg-f1-dark py-12 sm:py-20"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 id="stats-heading" className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-4">
            <span className="text-white">BY THE</span>{' '}
            <span className="text-gradient">NUMBERS</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Precision measured. Performance proven. Excellence quantified.
          </p>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          role="list"
          aria-label="Performance statistics"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              role="listitem"
              className="stat-item group relative p-6 sm:p-8 glass rounded-lg border border-f1-light-gray hover:border-f1-accent transition-all duration-300 focus-within:border-f1-accent focus-within:ring-2 focus-within:ring-f1-accent"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              tabIndex={0}
              aria-label={`${stat.label}: ${stat.value}${stat.suffix} - ${stat.description}`}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-f1-accent/10 to-f1-purple/10 rounded-lg"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              <div className="relative z-10">
                <div className="mb-4">
                  <span className="stat-value text-5xl font-display font-bold text-f1-accent glow-text">
                    0
                  </span>
                  <span className="text-2xl text-gray-400 ml-2">
                    {stat.suffix}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {stat.label}
                </h3>
                <p className="text-sm text-gray-400">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
