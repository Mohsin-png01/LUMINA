import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

// Subtle background with soft gradient
export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none bg-[#FCFBFA]">
      {/* Static soft pearl gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#F5F4F2]/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#F0F0EE]/20 rounded-full blur-[120px]" />
    </div>
  )
}

// Minimal particles
export function FloatingParticles() {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // Only 5 particles, very slow
    setParticles(
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        delay: i * 2,
        x: (i + 1) * 15 + '%',
        size: Math.random() * 2 + 1,
      }))
    )
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-slate-200"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.x,
            top: '110%',
          }}
          animate={{
            y: '-120vh',
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 25 + particle.id * 5,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

// Subtle spotlight effect
export function SpotlightEffect() {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_800px_at_50%_50%,rgba(99,102,241,0.02)_0%,transparent_80%)]"
    />
  )
}

// Scroll indicator
export function ScrollIndicator() {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
    >
      <div className="text-[9px] text-slate-400 uppercase tracking-[0.3em] font-bold">Scroll</div>
      <div className="w-5 h-8 border border-slate-200 rounded-full flex justify-center p-1.5">
        <motion.div
          className="w-0.5 h-1.5 bg-slate-300 rounded-full"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

// Loading skeleton
export function LoadingSkeleton() {
  return (
    <div className="h-full min-h-[300px] bg-slate-50 overflow-hidden relative rounded-[24px] border border-slate-100">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

// Badge without pulse (simpler)
export function PulseBadge({ children, className = '' }) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

// Magnetic button (extremely subtle)
export function MagneticButton({ children, className = '' }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - rect.left - rect.width / 2
    const dy = e.clientY - rect.top - rect.height / 2
    mouseX.set(dx * 0.05)
    mouseY.set(dy * 0.05)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  )
}
