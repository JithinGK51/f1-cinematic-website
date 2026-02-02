'use client'

import { useLayoutEffect, useRef, useMemo } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import SectionTransition from './SectionTransition'

/**
 * Gallery Item Interface
 * Defines structure for gallery media items
 */
interface GalleryItem {
  readonly id: number
  readonly type: 'image' | 'video'
  readonly title: string
  readonly category: string
}

/**
 * Gallery Items Data
 * 
 * Media gallery items with categories:
 * - Racing, Performance, Engineering, Championship, Design, Innovation
 * 
 * Note: In production, this would be fetched from CMS or API
 */
const galleryItems: ReadonlyArray<GalleryItem> = [
  { id: 1, type: 'image', title: 'Speed Demon', category: 'Racing' },
  { id: 2, type: 'video', title: 'Track Mastery', category: 'Performance' },
  { id: 3, type: 'image', title: 'Precision Engine', category: 'Engineering' },
  { id: 4, type: 'video', title: 'Victory Lap', category: 'Championship' },
  { id: 5, type: 'image', title: 'Aerodynamic Excellence', category: 'Design' },
  { id: 6, type: 'video', title: 'The Future', category: 'Innovation' },
] as const

/**
 * Gallery Section Component
 * 
 * Displays media gallery with parallax effects:
 * - Alternating parallax directions (up/down)
 * - Scale and fade entrance animations
 * - Hover effects with overlay reveals
 * 
 * Animation Strategy:
 * 1. Parallax: Alternating directions create dynamic motion
 * 2. Entrance: Scale + fade for dramatic reveal
 * 3. Hover: Overlay and content reveal on interaction
 */
export default function GallerySection() {
  // DOM references
  const sectionRef = useRef<HTMLElement>(null)
  const itemsRef = useRef<HTMLDivElement>(null)

  // Memoize gallery items to prevent recreation
  const itemsArray = useMemo(() => galleryItems, [])

  useLayoutEffect(() => {
    // Validate ref exists
    if (!sectionRef.current || !itemsRef.current) {
      return
    }

    // Wait for next frame to ensure DOM is measured
    requestAnimationFrame(() => {
      const ctx = gsap.context(() => {
        /**
         * Query all gallery item elements
         * Using querySelectorAll with type assertion for safety
         */
        const items = itemsRef.current?.querySelectorAll<HTMLElement>('.gallery-item')

        // Validate items exist
        if (!items || items.length === 0) {
          console.warn('GallerySection: No gallery items found')
          return
        }

        /**
         * ANIMATION LOOP: Process each gallery item
         * 
         * Each item gets two animations:
         * 1. Parallax effect (alternating directions)
         * 2. Entrance animation (scale + fade)
         */
        items.forEach((item, index) => {
          /**
           * ANIMATION 1: Parallax Effect
           * 
           * Strategy: Alternating directions for visual interest
           * - Even indices: Move up (-50px)
           * - Odd indices: Move down (+50px)
           * - Creates wave-like motion effect
           * 
           * Visual Effect: Items appear to move in opposite directions
           */
          const parallaxDirection = index % 2 === 0 ? -50 : 50
          
          gsap.to(item, {
            y: parallaxDirection,      // Alternating direction
            scrollTrigger: {
              trigger: item,            // Watch this item
              start: 'top bottom',      // When item enters viewport
              end: 'bottom top',        // When item leaves viewport
              scrub: 1,                 // Smooth scroll-link
            },
            ease: 'none',              // Linear for scroll-linked
            force3D: true,              // GPU acceleration
          })

          /**
           * ANIMATION 2: Entrance Reveal
           * 
           * Strategy: Scale + fade for dramatic effect
           * - Starts at 80% scale and invisible
           * - Grows to 100% while fading in
           * - Triggers when item is 85% visible
           * 
           * Visual Effect: Items "zoom in" as they appear
           */
          gsap.from(item, {
            opacity: 0,                // Start invisible
            scale: 0.8,                // Start at 80% size
            duration: 1,                // 1 second animation
            ease: 'power3.out',         // Smooth deceleration
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',         // Start when item top hits 85%
            },
            immediateRender: false,     // Don't render initial state
          })
        })
      }, sectionRef)

      // Cleanup
      return () => {
        ctx.revert()
      }
    })
  }, [itemsArray]) // Re-run if items change

  return (
    <SectionTransition id="media" className="min-h-screen py-20">
      <section
        ref={sectionRef}
        className="relative min-h-screen overflow-hidden bg-f1-dark"
      >
        <div className="container mx-auto px-6 py-20 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-f1-accent text-sm font-bold tracking-wider uppercase mb-4 block">
              Media Gallery
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-4">
              <span className="text-white">VISUAL</span>{' '}
              <span className="text-gradient">EXCELLENCE</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Capturing moments of speed, precision, and engineering mastery
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <div
            ref={itemsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="gallery-item group relative h-[400px] glass rounded-lg overflow-hidden cursor-pointer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, z: 10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Placeholder for image/video */}
                <div className="absolute inset-0 bg-gradient-to-br from-f1-accent/20 via-f1-red/20 to-f1-purple/20">
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 border-4 border-white rounded-full flex items-center justify-center">
                        <div className="w-0 h-0 border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-f1-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-f1-accent text-xs font-bold uppercase mb-2 block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SectionTransition>
  )
}
