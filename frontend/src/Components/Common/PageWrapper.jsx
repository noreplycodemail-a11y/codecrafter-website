import React, { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Page change transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.25,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
}

export const PageWrapper = ({ children }) => {
  const { pathname, search } = useLocation()
  const routeKey = `${pathname}${search}`
  const isMountedRef = useRef(true)
  const hasSettledRef = useRef(false)

  useLayoutEffect(() => {
    isMountedRef.current = true
    hasSettledRef.current = false
    delete document.documentElement.dataset.ccwsSettledRoute

    // Initialize newly mounted ScrollTriggers synchronously in forward DOM order
    // so earlier triggers never remain uninitialized (end === 0) on scroll updates.
    if (ScrollTrigger.getAll().length > 0) {
      ScrollTrigger.refresh()
    }

    return () => {
      isMountedRef.current = false
      if (document.documentElement.dataset.ccwsSettledRoute === routeKey) {
        delete document.documentElement.dataset.ccwsSettledRoute
      }
    }
  }, [routeKey])

  const handleAnimationComplete = (definition) => {
    if (
      definition !== 'animate' ||
      !isMountedRef.current ||
      hasSettledRef.current
    ) {
      return
    }

    hasSettledRef.current = true
    document.documentElement.dataset.ccwsSettledRoute = routeKey

    if (ScrollTrigger.getAll().length > 0) {
      ScrollTrigger.refresh()
    }

    window.dispatchEvent(
      new CustomEvent('ccws:page-entered', { detail: { routeKey } })
    )
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationComplete={handleAnimationComplete}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  )
}

/**
 * ScrollReveal Component
 * Triggers smooth animation when the element enters viewport on scroll.
 */
export const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className = '',
}) => {
  const getInitialOffsets = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: 40, x: 0 }
      case 'down':
        return { opacity: 0, y: -40, x: 0 }
      case 'left':
        return { opacity: 0, x: 40, y: 0 }
      case 'right':
        return { opacity: 0, x: -40, y: 0 }
      case 'zoom':
        return { opacity: 0, scale: 0.92, y: 20 }
      default:
        return { opacity: 0, y: 40, x: 0 }
    }
  }

  return (
    <motion.div
      initial={getInitialOffsets()}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerContainer
 * Automatically staggers child elements when scrolled into view.
 */
export const StaggerContainer = ({
  children,
  staggerDelay = 0.15,
  className = '',
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * StaggerItem
 * Child item inside StaggerContainer
 */
export const StaggerItem = ({ children, className = '' }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default PageWrapper
