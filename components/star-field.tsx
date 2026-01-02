"use client"

import { useEffect, useRef, useState } from "react"

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  twinkleSpeed: number
  twinkleOffset: number
  color: string
  layer: number
}

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const animationRef = useRef<number>()
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
      const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight })
      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !dimensions.width) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = dimensions.width
    canvas.height = dimensions.height

    const createStars = () => {
      const stars: Star[] = []
      const numStars = Math.floor((dimensions.width * dimensions.height) / 8000)

      for (let i = 0; i < numStars; i++) {
        const layer = Math.random() > 0.7 ? 2 : 1
        stars.push({
          x: Math.random() * dimensions.width,
          y: Math.random() * dimensions.height,
          size: layer === 1 ? Math.random() * 1.5 + 0.5 : Math.random() * 2 + 1,
          opacity: Math.random() * 0.6 + 0.2,
          twinkleSpeed: layer === 1 ? Math.random() * 0.01 + 0.003 : Math.random() * 0.005 + 0.001,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: Math.random() > 0.5 ? 'rgba(255, 255, 255, ' : 'rgba(147, 112, 219, ',
          layer,
        })
      }

      starsRef.current = stars
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7
        const alpha = star.opacity * twinkle

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `${star.color}${alpha})`
        ctx.fill()

        if (star.layer === 2) {
          star.x += 0.01 * (Math.random() - 0.5)
          star.y += 0.01 * (Math.random() - 0.5)
          if (star.x < 0 || star.x > canvas.width) star.x = Math.random() * canvas.width
          if (star.y < 0 || star.y > canvas.height) star.y = Math.random() * canvas.height
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    createStars()
    animate(0)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [dimensions])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />
}
