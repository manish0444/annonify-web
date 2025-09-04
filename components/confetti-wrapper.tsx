"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface ConfettiWrapperProps {
  trigger: boolean
  onComplete?: () => void
  children: React.ReactNode
}

export function ConfettiWrapper({ trigger, onComplete, children }: ConfettiWrapperProps) {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (trigger) {
      setShowConfetti(true)
      const timer = setTimeout(() => {
        setShowConfetti(false)
        onComplete?.()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [trigger, onComplete])

  const confettiColors = ["#ea580c", "#f97316", "#fbbf24", "#34d399", "#60a5fa", "#a78bfa"]
  const confettiShapes = ["circle", "square", "triangle"]

  return (
    <div className="relative">
      {children}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 100 }).map((_, i) => {
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)]
            const shape = confettiShapes[Math.floor(Math.random() * confettiShapes.length)]
            const size = Math.random() * 8 + 4
            const startX = Math.random() * window.innerWidth
            const endX = startX + (Math.random() - 0.5) * 200

            return (
              <motion.div
                key={i}
                className={`absolute ${
                  shape === "circle" ? "rounded-full" : shape === "square" ? "rounded-sm" : "clip-triangle"
                }`}
                style={{
                  width: size,
                  height: size,
                  backgroundColor: color,
                }}
                initial={{
                  x: startX,
                  y: -20,
                  rotate: 0,
                  opacity: 1,
                  scale: 1,
                }}
                animate={{
                  x: endX,
                  y: window.innerHeight + 20,
                  rotate: Math.random() * 720 - 360,
                  opacity: 0,
                  scale: 0.5,
                }}
                transition={{
                  duration: Math.random() * 2 + 2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: Math.random() * 0.5,
                }}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
