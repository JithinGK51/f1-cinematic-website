'use client'

import { useLayoutEffect, useRef, useMemo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import SectionTransition from './SectionTransition'

/**
 * Story Point Interface
 * Defines structure for timeline story points
 */
interface StoryPoint {
  readonly year: string
  readonly title: string
  readonly description: string
}

/**
 * About Section Component
 * 
 * Displays company story with timeline:
 * - Staggered content animations
 * - Parallax image effect
 * - Timeline with year badges
 * 
 * Animation Strategy:
 * 1. Content: Staggered fade-in from below
 * 2. Image: Parallax upward movement
 * 3. Timeline: Individual card animations
 */
export default function AboutSection() {
  // DOM references
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  /**
   * Story Points Data
   * 
   * Company timeline milestones:
   * - 2020: Foundation
   * - 2022: Breakthrough
   * - 2024: Future vision
   * 
   * Note: In production, this would come from CMS
   */
  const storyPoints = useMemo<ReadonlyArray<StoryPoint>>(() => [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'Born from a passion for speed and innovation, we set out to redefine what\'s possible in motorsport.',
    },
    {
      year: '2022',
      title: 'Breaking Barriers',
      description: 'Achieved record-breaking performance with cutting-edge technology and precision engineering.',
    },
    {
      year: '2024',
      title: 'The Future',
      description: 'Pushing boundaries every day, creating the next generation of racing excellence.',
    },
  ] as const, []) // Memoize to prevent recreation

  useLayoutEffect(() => {
    // Validate all refs exist
    if (!sectionRef.current || !contentRef.current || !imageRef.current) {
      return
    }

    // Create scoped animation context
    const ctx = gsap.context(() => {
      /**
       * ANIMATION 1: Content Staggered Entrance
       * 
       * Strategy: Animate all child elements with stagger
       * - Each child fades in from below
       * - 0.2s delay between each element
       * - Creates sequential reveal effect
       * 
       * Technical: Uses children array for automatic stagger
       */
      const contentChildren = Array.from(contentRef.current.children) as HTMLElement[]
      
      if (contentChildren.length > 0) {
        gsap.from(contentChildren, {
          y: 100,                     // Start 100px below
          opacity: 0,                // Start invisible
          duration: 1,                // 1 second per element
          ease: 'power3.out',         // Smooth deceleration
          stagger: 0.2,               // 0.2s delay between elements
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',        // Start when section top hits 80%
          },
          immediateRender: false,
        })
      }

      /**
       * ANIMATION 2: Image Parallax
       * 
       * Strategy: Image moves up slower than scroll
       * - Moves up 100px while section scrolls
       * - Scroll-linked for smooth parallax
       * - Creates depth illusion
       * 
       * Visual Effect: Image appears to float independently
       */
      gsap.to(imageRef.current, {
        y: -100,                     // Move up 100px
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',       // When section enters viewport
          end: 'bottom top',         // When section leaves viewport
          scrub: 1,                  // Smooth scroll-link
        },
        ease: 'none',                // Linear for scroll-linked
        force3D: true,                // GPU acceleration
      })
    }, sectionRef)

    // Cleanup
    return () => {
      ctx.revert()
    }
  }, []) // Empty deps: only run once

  return (
    <SectionTransition id="about" className="min-h-screen py-20">
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-f1-dark"
      >
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div ref={contentRef} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-f1-accent text-sm font-bold tracking-wider uppercase mb-4 block">
                  Our Story
                </span>
                <h2 id="about-heading" className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-4 sm:mb-6">
                  <span className="text-white">RACING</span>{' '}
                  <span className="text-gradient">LEGACY</span>
                </h2>
              </motion.div>

              <motion.p
                className="text-base sm:text-lg text-gray-400 leading-relaxed"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                For decades, we've been at the forefront of motorsport innovation. Every curve,
                every straight, every second counts. Our commitment to excellence drives us to
                push beyond limits and redefine what's possible.
              </motion.p>

              {/* Story Timeline */}
              <ol className="space-y-6 mt-8 sm:mt-12" aria-label="Company timeline">
                {storyPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    className="glass p-4 sm:p-6 rounded-lg border border-f1-light-gray"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0" aria-hidden="true">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-f1-accent/20 flex items-center justify-center border border-f1-accent">
                          <span className="text-f1-accent font-bold text-xs sm:text-sm">{point.year}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{point.title}</h3>
                        <p className="text-sm sm:text-base text-gray-400">{point.description}</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Image/Visual */}
            <div ref={imageRef} className="relative">
              <motion.div
                className="relative h-[600px] glass rounded-lg overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-f1-accent/20 to-f1-red/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 border-4 border-f1-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl font-display font-bold text-f1-accent">F1</span>
                    </div>
                    <p className="text-gray-400 text-sm">Visual Content Placeholder</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </SectionTransition>
  )
}
