'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import SectionTransition from './SectionTransition'

// Register ScrollTrigger plugin on client side
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface TimelineItem {
  year: string
  title: string
  description: string
  achievement: string
}

const timelineItems: TimelineItem[] = [
  {
    year: '2020',
    title: 'Foundation',
    description: 'The journey begins with a vision to revolutionize motorsport.',
    achievement: 'First Championship',
  },
  {
    year: '2021',
    title: 'Innovation',
    description: 'Breakthrough technology sets new industry standards.',
    achievement: 'Tech Award',
  },
  {
    year: '2022',
    title: 'Excellence',
    description: 'Record-breaking performance and unmatched precision.',
    achievement: 'World Record',
  },
  {
    year: '2023',
    title: 'Dominance',
    description: 'Unprecedented success across all racing categories.',
    achievement: 'Triple Crown',
  },
  {
    year: '2024',
    title: 'Future',
    description: 'Pioneering the next generation of racing technology.',
    achievement: 'Innovation Leader',
  },
]

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  // Use useLayoutEffect to ensure DOM is fully laid out before GSAP runs
  // useLayoutEffect runs synchronously after DOM mutations but before paint
  // This prevents the "Cannot read properties of undefined" error
  useLayoutEffect(() => {
    // Early return if refs are not available
    // This check ensures we don't run GSAP on undefined elements
    if (!sectionRef.current || !timelineRef.current) {
      return
    }

    // Use gsap.context for scoped animations and proper cleanup
    // This ensures all animations are tied to the component lifecycle
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      const timeline = timelineRef.current

      // Validate elements exist before proceeding
      if (!section || !timeline) {
        console.warn('TimelineSection: Required DOM elements not found')
        return
      }

      // Wait for next frame to ensure all elements are measured
      // This is critical for accurate scrollWidth calculations
      requestAnimationFrame(() => {
        // CRITICAL FIX: Use gsap.utils.toArray() to safely convert NodeList to HTMLElement array
        // querySelectorAll returns NodeList, which may contain non-HTML elements
        // toArray<HTMLElement>() filters and converts to proper HTMLElement array
        const items = gsap.utils.toArray<HTMLElement>(
          timeline.querySelectorAll('.timeline-item')
        )
        
        // Validate items array exists and has elements
        // Empty array check prevents "bind" errors from undefined ScrollTrigger
        if (!items || items.length === 0) {
          console.warn('TimelineSection: No timeline items found')
          return
        }

        // Calculate scroll distance after elements are measured
        // scrollWidth is only accurate after layout
        const timelineWidth = timeline.scrollWidth
        const viewportWidth = window.innerWidth
        const scrollDistance = Math.max(0, timelineWidth - viewportWidth)

        // Early return if no scroll distance (prevents errors)
        if (scrollDistance <= 0) {
          return
        }

        // Create main horizontal scroll trigger
        // This pins the section and enables horizontal scrolling
        // CRITICAL: Store the ScrollTrigger instance to reference in containerAnimation
        const mainScrollTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${scrollDistance}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true, // Recalculate on resize
        })

        // Validate ScrollTrigger was created successfully
        // This prevents "Cannot read properties of undefined (reading 'bind')" errors
        if (!mainScrollTrigger) {
          console.error('TimelineSection: Failed to create main ScrollTrigger')
          return
        }

        // Animate timeline container horizontally
        // This creates the horizontal scroll effect
        gsap.to(timeline, {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })

        // Animate individual timeline items as they come into view
        // CRITICAL FIX: items is now a proper HTMLElement[] array from gsap.utils.toArray()
        // This ensures each item is a valid HTMLElement before animation
        items.forEach((item, index) => {
          // Double validation: Ensure item is HTMLElement (should be guaranteed by toArray)
          // This is a safety check for edge cases
          if (!(item instanceof HTMLElement)) {
            console.warn(`TimelineSection: Item ${index} is not a valid HTMLElement`)
            return
          }

          // Create animation for each item
          // CRITICAL FIX: containerAnimation now references a validated ScrollTrigger instance
          // mainScrollTrigger is guaranteed to exist due to validation above
          // This prevents "bind" errors from undefined ScrollTrigger
          gsap.from(item, {
            x: 100,
            opacity: 0,
            scale: 0.9,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'left 80%',
              end: 'left 20%',
              containerAnimation: mainScrollTrigger, // Safe: mainScrollTrigger validated above
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
        })

        // Refresh ScrollTrigger after all animations are set up
        // This ensures accurate calculations and proper binding
        ScrollTrigger.refresh()
      })
    }, sectionRef) // Scope context to sectionRef for proper cleanup

    // Cleanup function: reverts all GSAP animations and ScrollTriggers
    // This prevents memory leaks and ensures proper unmounting
    return () => {
      ctx.revert()
      // Additional cleanup: kill any orphaned ScrollTriggers
      // This ensures no lingering animations after component unmounts
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars?.trigger === sectionRef.current) {
          trigger.kill()
        }
      })
    }
  }, []) // Empty deps: only run once after initial mount

  return (
    <SectionTransition id="experience" className="min-h-screen py-20">
      <section
        ref={sectionRef}
        className="relative min-h-screen overflow-hidden bg-f1-gray"
      >
        {/* Header Section - Sticky during scroll */}
        <div className="sticky top-0 h-screen flex items-center z-10 pointer-events-none">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-f1-accent text-sm font-bold tracking-wider uppercase mb-4 block">
                Our Journey
              </span>
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-4">
                <span className="text-gradient">EXPERIENCE</span>{' '}
                <span className="text-white">TIMELINE</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A decade of excellence, innovation, and record-breaking achievements
              </p>
            </motion.div>
          </div>
        </div>

        {/* Horizontal Scroll Timeline Container */}
        {/* This div will be animated horizontally by GSAP */}
        <div
          ref={timelineRef}
          className="relative h-screen flex items-center"
          style={{ width: 'max-content' }}
        >
          {/* Timeline Items Wrapper */}
          <div className="flex gap-8 px-6 py-20">
            {timelineItems.map((item, index) => (
              <motion.div
                key={`timeline-${item.year}-${index}`}
                className="timeline-item flex-shrink-0 w-[400px] glass p-8 rounded-lg border border-f1-light-gray relative"
                // Initial state matches GSAP animation start
                // This prevents flash of unstyled content
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                // Framer Motion fallback (GSAP will override)
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
              >
                {/* Year Badge */}
                <div className="absolute -top-6 left-8">
                  <div className="px-4 py-2 bg-f1-accent text-f1-dark font-bold rounded-full text-sm glow-accent">
                    {item.year}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-4">
                  <h3 className="text-2xl font-display font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-f1-accent rounded-full glow-accent"></div>
                    <span className="text-f1-accent text-sm font-bold">
                      {item.achievement}
                    </span>
                  </div>
                </div>

                {/* Connecting Line */}
                {index < timelineItems.length - 1 && (
                  <div className="absolute top-1/2 -right-4 w-8 h-0.5 bg-f1-accent opacity-50"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SectionTransition>
  )
}
