// components/hero.tsx (cosmic updates with orbiting element)
"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-8 relative">
      <motion.div
        className="absolute w-4 h-4 bg-purple-400 rounded-full"
        style={{ top: '40%', left: '50%' }}
        animate={{
          rotate: 360,
          x: [0, 50, 0, -50, 0],
          y: [0, 50, 0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-7xl md:text-9xl font-light text-slate-200 mb-8 tracking-wider">
            RAHUL
            <motion.div
              className="inline-block w-6 h-6 bg-blue-400 rounded-full ml-4"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg font-light text-slate-400 mb-4 tracking-wide"
          >
            Data Analyst & Business Intelligence Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-sm font-light text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            MS in Business Intelligence & Analytics from Stevens Institute of Technology. Exploring the universe of data to
            uncover insights that drive innovation.
          </motion.p>
        </motion.div>

        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={24} strokeWidth={1} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
