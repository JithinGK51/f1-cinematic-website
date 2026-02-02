'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { handleKeyboardNavigation, getNavAriaLabel } from '@/lib/accessibility'

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    // Animate nav on mount
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })

    // Navbar scroll effect
    const handleScroll = () => {
      if (window.scrollY > 100) {
        navRef.current?.classList.add('scrolled')
      } else {
        navRef.current?.classList.remove('scrolled')
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = ['Home', 'About', 'Experience', 'Media', 'Stats', 'Contact']

  // Handle keyboard navigation for menu toggle
  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  return (
    <nav
      ref={navRef}
      role="navigation"
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-scrolled glass"
    >
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            className="logo focus:outline-none focus:ring-2 focus:ring-f1-accent focus:ring-offset-2 focus:ring-offset-f1-dark rounded"
            aria-label="F1 Cinema home"
          >
            <h1 className="text-xl sm:text-2xl font-display font-bold text-f1-accent glow-text">
              F1<span className="text-white">CINEMA</span>
            </h1>
          </a>

          {/* Desktop Menu */}
          <ul
            role="menubar"
            className="hidden md:flex items-center space-x-4 lg:space-x-8"
            aria-label="Main menu"
          >
            {menuItems.map((item, index) => {
              const href = `#${item.toLowerCase()}`
              const isActive = activeSection === item.toLowerCase()
              return (
                <li key={item} role="none">
                  <motion.a
                    href={href}
                    role="menuitem"
                    aria-label={getNavAriaLabel(item, isActive)}
                    aria-current={isActive ? 'page' : undefined}
                    className="nav-link text-sm font-medium text-gray-300 hover:text-f1-accent transition-colors duration-300 relative group focus:outline-none focus:ring-2 focus:ring-f1-accent focus:ring-offset-2 focus:ring-offset-f1-dark rounded px-2 py-1"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    onKeyDown={(e) =>
                      handleKeyboardNavigation(e, () => {
                        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
                      })
                    }
                  >
                    {item}
                    <motion.span
                      className="absolute bottom-0 left-0 h-0.5 bg-f1-accent"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                      aria-hidden="true"
                    />
                  </motion.a>
                </li>
              )
            })}
          </ul>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden text-f1-accent focus:outline-none focus:ring-2 focus:ring-f1-accent focus:ring-offset-2 focus:ring-offset-f1-dark rounded p-2"
            onClick={handleMenuToggle}
            onKeyDown={(e) => handleKeyboardNavigation(e, handleMenuToggle)}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-menu"
              role="navigation"
              aria-label="Mobile menu"
              className="md:hidden mt-4 space-y-4 pb-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul role="menubar" className="space-y-4">
                {menuItems.map((item, index) => {
                  const href = `#${item.toLowerCase()}`
                  return (
                    <li key={item} role="none">
                      <motion.a
                        href={href}
                        role="menuitem"
                        aria-label={getNavAriaLabel(item)}
                        className="block text-gray-300 hover:text-f1-accent transition-colors focus:outline-none focus:ring-2 focus:ring-f1-accent focus:ring-offset-2 focus:ring-offset-f1-dark rounded px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                        onKeyDown={(e) =>
                          handleKeyboardNavigation(e, () => {
                            setIsMenuOpen(false)
                            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
                          })
                        }
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        {item}
                      </motion.a>
                    </li>
                  )
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

    </nav>
  )
}
