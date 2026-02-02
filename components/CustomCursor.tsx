'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    // Update mouse position - safe, no DOM API calls
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Check for interactive elements with SAFE DOM API access
    // CRITICAL: e.target can be Text, SVGElement, or other non-HTML nodes
    // We MUST validate it's an Element/HTMLElement before using DOM methods
    const handleMouseEnter = (e: MouseEvent) => {
      // Step 1: Validate target is an Element (base class for all DOM elements)
      // This prevents "closest is not a function" errors on Text nodes, SVG elements, etc.
      if (!(e.target instanceof Element)) {
        return
      }

      // Step 2: Cast to Element (safe - we've validated above)
      // Element has tagName and closest() method
      const target = e.target as Element

      // Step 3: Check tagName (works on Element, safe)
      const isLink = target.tagName === 'A'
      const isButton = target.tagName === 'BUTTON'

      // Step 4: Safely check for closest() - Element.prototype.closest exists
      // closest() returns Element | null, so we check for truthy value
      const hasLinkAncestor = target.closest('a') !== null
      const hasButtonAncestor = target.closest('button') !== null

      // Step 5: Check classList - requires HTMLElement (not just Element)
      // SVG elements have classList but we need to check instanceof for safety
      let hasCursorPointer = false
      if (target instanceof HTMLElement) {
        // HTMLElement has classList - safe to use
        hasCursorPointer = target.classList.contains('cursor-pointer')
      }

      // Step 6: Set hover state if any condition matches
      if (isLink || isButton || hasLinkAncestor || hasButtonAncestor || hasCursorPointer) {
        setIsHovering(true)
      }
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
    }

    // Use mousemove on document for better tracking
    // This ensures cursor updates even outside window bounds
    const handleMouseMove = (e: MouseEvent) => {
      updateMousePosition(e)
      
      // Also check hover state on mousemove for dynamic elements
      // This handles cases where elements are added/removed dynamically
      if (e.target instanceof Element) {
        const target = e.target as Element
        const isLink = target.tagName === 'A'
        const isButton = target.tagName === 'BUTTON'
        const hasLinkAncestor = target.closest('a') !== null
        const hasButtonAncestor = target.closest('button') !== null
        
        let hasCursorPointer = false
        if (target instanceof HTMLElement) {
          hasCursorPointer = target.classList.contains('cursor-pointer')
        }

        if (isLink || isButton || hasLinkAncestor || hasButtonAncestor || hasCursorPointer) {
          setIsHovering(true)
        } else {
          setIsHovering(false)
        }
      }
    }

    // Attach event listeners
    // Using document for mousemove ensures cursor works everywhere
    document.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseenter', handleMouseEnter, true)
    document.addEventListener('mouseleave', handleMouseLeave, true)

    // Cleanup: Remove all event listeners
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseenter', handleMouseEnter, true)
      document.removeEventListener('mouseleave', handleMouseLeave, true)
    }
  }, [])

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      >
        <motion.div
          className="w-2 h-2 bg-f1-accent rounded-full"
          animate={{
            scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
        }}
      >
        <motion.div
          className="w-10 h-10 border-2 border-f1-accent rounded-full"
          animate={{
            scale: isClicking ? 0.9 : isHovering ? 1.8 : 1,
            opacity: isHovering ? 0.8 : 0.4,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Glow effect */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997]"
        animate={{
          x: mousePosition.x - 30,
          y: mousePosition.y - 30,
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 20,
        }}
      >
        <motion.div
          className="w-16 h-16 rounded-full glow-accent"
          animate={{
            scale: isHovering ? 1.5 : 0.8,
            opacity: isHovering ? 0.6 : 0.2,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </>
  )
}
