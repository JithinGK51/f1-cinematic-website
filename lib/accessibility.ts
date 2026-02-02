/**
 * Accessibility utilities for keyboard navigation and ARIA attributes
 */

/**
 * Handle keyboard navigation for interactive elements
 */
export function handleKeyboardNavigation(
  event: React.KeyboardEvent,
  onAction: () => void
) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    onAction()
  }
}

/**
 * Get ARIA label for navigation items
 */
export function getNavAriaLabel(item: string, isActive?: boolean) {
  return `${item} navigation link${isActive ? ', current page' : ''}`
}

/**
 * Get ARIA live region attributes for dynamic content
 */
export function getAriaLiveAttributes(polite: boolean = false) {
  return {
    'aria-live': polite ? 'polite' : 'assertive',
    'aria-atomic': 'true',
  }
}

/**
 * Focus management utilities
 */
export function focusElement(element: HTMLElement | null) {
  if (element) {
    element.focus()
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
}

/**
 * Trap focus within a container (for modals, dropdowns)
 */
export function trapFocus(
  container: HTMLElement,
  event: KeyboardEvent
) {
  if (event.key !== 'Tab') return

  const focusableElements = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )

  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  if (event.shiftKey) {
    if (document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    }
  } else {
    if (document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }
}
