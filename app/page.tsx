// app/page.tsx (corrected with cosmic enhancements and black hole scroll effect)
"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LoadingScreen } from "@/components/loading-screen"
import { StarField } from "@/components/star-field"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { FloatingElements } from "@/components/floating-elements"


export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true)

  // Loading timer effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  // Black hole scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const distortion = (rect.top / window.innerHeight) * 20 // Calculate warp
          section.style.transform = `perspective(1000px) rotateX(${distortion}deg) scale(${1 + distortion / 100})`
          // Add swirling particles via additional motion divs if desired
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0c29] to-[#302b63] text-slate-100 relative overflow-x-hidden"> {/* Cosmic gradient */}
      <StarField />
      <FloatingElements />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Navigation />

            <main className="relative z-10">
  <Hero />
  <About />
  <Skills />
  <Experience />
  <Projects />
 
  <Contact />
</main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}