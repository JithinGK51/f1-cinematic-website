'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

/**
 * Footer Component
 * 
 * Site footer with immersive reveal animation:
 * - Clip-path reveal effect (top-to-bottom)
 * - Staggered content animations
 * - Newsletter signup form
 * - Social media links
 * 
 * Animation Strategy:
 * 1. Reveal: Clip-path animation creates dramatic reveal
 * 2. Content: Staggered fade-in for sequential appearance
 * 3. Hover: Micro-interactions on links and buttons
 */
export default function Footer() {
  // DOM references
  const footerRef = useRef<HTMLElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    // Validate refs exist
    if (!footerRef.current || !revealRef.current) {
      return
    }

    // Create scoped animation context
    const ctx = gsap.context(() => {
      /**
       * ANIMATION 1: Immersive Reveal Effect
       * 
       * Strategy: Clip-path animation from top
       * - Starts with clip-path: inset(100% 0 0 0) (fully hidden from top)
       * - Animates to inset(0 0 0 0) (fully visible)
       * - Creates dramatic "reveal" effect
       * 
       * Visual Effect: Footer "slides down" into view
       * Technical: Clip-path is GPU accelerated
       */
      gsap.from(revealRef.current, {
        clipPath: 'inset(100% 0 0 0)', // Start: hidden from top
        duration: 1.5,                  // 1.5 second animation
        ease: 'power3.inOut',          // Smooth acceleration/deceleration
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',            // Start when footer top hits 90% of viewport
        },
        immediateRender: false,
      })

      /**
       * ANIMATION 2: Content Staggered Entrance
       * 
       * Strategy: Footer items fade in sequentially
       * - Each item starts 50px below and invisible
       * - 0.15s stagger creates wave effect
       * - Triggers slightly earlier than reveal (85% vs 90%)
       * 
       * Visual Effect: Content appears in sequence
       */
      const footerItems = footerRef.current.querySelectorAll<HTMLElement>('.footer-item')
      
      if (footerItems.length > 0) {
        gsap.from(footerItems, {
          y: 50,                       // Start 50px below
          opacity: 0,                  // Start invisible
          duration: 1,                 // 1 second per item
          ease: 'power3.out',          // Smooth deceleration
          stagger: 0.15,               // 0.15s delay between items
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',          // Start slightly earlier
          },
          immediateRender: false,
        })
      }
    }, footerRef)

    // Cleanup
    return () => {
      ctx.revert()
    }
  }, []) // Empty deps: only run once

  return (
    <footer
      ref={footerRef}
      className="relative bg-f1-dark border-t border-f1-light-gray overflow-hidden"
    >
      {/* Reveal Overlay */}
      <div
        ref={revealRef}
        className="absolute inset-0 bg-f1-gray z-10"
        style={{ clipPath: 'inset(100% 0 0 0)' }}
      />

      <div className="container mx-auto px-6 py-16 relative z-20">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            className="footer-item"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-2xl font-display font-bold text-f1-accent mb-4 glow-text">
              F1<span className="text-white">CINEMA</span>
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Experience the future of motion. Where precision meets passion.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full border border-f1-light-gray flex items-center justify-center text-gray-400 hover:text-f1-accent hover:border-f1-accent transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div className="footer-item">
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Experience', 'Media', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-f1-accent transition-colors text-sm block"
                    whileHover={{ x: 5 }}
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div className="footer-item">
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              {['News', 'Press Kit', 'Careers', 'Partners'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    className="text-gray-400 hover:text-f1-accent transition-colors text-sm block"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div className="footer-item">
            <h4 className="text-white font-bold mb-4">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest news and updates delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-f1-gray border border-f1-light-gray rounded-lg text-white text-sm focus:border-f1-accent focus:outline-none"
              />
              <motion.button
                className="px-4 py-2 bg-f1-accent text-f1-dark font-bold rounded-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                →
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-f1-light-gray pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-gray-500 text-sm">
            © 2024 F1 Cinema. Inspired by Formula 1 and award-winning web design.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-f1-accent transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-500 hover:text-f1-accent transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-500 hover:text-f1-accent transition-colors">
              Cookies
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
