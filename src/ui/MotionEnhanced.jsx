/* eslint-disable react-refresh/only-export-components */
import { motion } from 'framer-motion'

// Page transitions
export const pageVariants = {
  initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, filter: 'blur(6px)' },
}

// Product card animations
export const cardVariants = {
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  hover: {
    y: -8,
    boxShadow: '0 20px 40px rgba(124, 58, 237, 0.2)',
    transition: { duration: 0.3 },
  },
}

// Container stagger animation
export const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

// Text animations
export const textVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

// Glow effect
export const glowVariants = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(124, 58, 237, 0.3)',
      '0 0 40px rgba(124, 58, 237, 0.5)',
      '0 0 20px rgba(124, 58, 237, 0.3)',
    ],
    transition: { duration: 3, repeat: Infinity },
  },
}

// Floating animation
export const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
}

// Rotating animation
export const rotatingVariants = {
  animate: {
    rotate: 360,
    transition: { duration: 20, repeat: Infinity, ease: 'linear' },
  },
}

// Bounce animation
export const bounceVariants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 1, repeat: Infinity, ease: 'easeInOut' },
  },
}

// Shimmer loading animation
export const shimmerVariants = {
  animate: {
    backgroundPosition: ['200% center', '-200% center'],
    transition: { duration: 2, repeat: Infinity },
  },
}

// Slide in animations
export const slideInFromLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

export const slideInFromRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

// Scale and fade
export const scaleInVariants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
}

// Page wrapper
export function Page({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Staggered container
export function StaggerContainer({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {children}
    </motion.div>
  )
}

// Animated card wrapper
export function AnimatedCard({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={cardVariants}
      whileHover="hover"
    >
      {children}
    </motion.div>
  )
}

// Scroll reveal animation
export function ScrollReveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  )
}

// Pulse animation
export function PulseElement({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      animate={{
        opacity: [1, 0.5, 1],
        scale: [1, 1.05, 1],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {children}
    </motion.div>
  )
}
