// Updated components/floating-elements.tsx (fix window reference with client-side dimensions)

"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function FloatingElements() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    }

    updateDimensions() // Initial set
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  if (dimensions.width === 0) return null // Skip render until dimensions are set

  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      {/* Floating cosmic dust particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
          initial={{
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
          }}
          animate={{
            y: [null, Math.random() * dimensions.height],
            x: [null, Math.random() * dimensions.width],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
        />
      ))}

      {/* Subtle gradient orbs */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute w-32 h-32 rounded-full opacity-5"
          style={{
            background: `radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)`,
            left: `${20 + i * 30}%`,
            top: `${30 + i * 20}%`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Comets */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`comet-${i}`}
          className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_5px_rgba(255,255,255,0.5)]"
          initial={{ x: -50, y: Math.random() * dimensions.height }}
          animate={{ x: dimensions.width + 50 }}
          transition={{ duration: Math.random() * 10 + 5, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  )
}
