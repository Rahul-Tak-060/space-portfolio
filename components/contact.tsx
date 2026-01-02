// components/contact.tsx (full corrected code with complete EmailJS handling, rocket animation, and phone link)

"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import emailjs from '@emailjs/browser' // Import EmailJS

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [submitted, setSubmitted] = useState(false) // Track submit
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    emailjs.send(
      'service_2jq9lqo', // Your Service ID
      'template_zo3oaiz', // Your Template ID
      formData,
      'KAo2NIUjqpLrTwSAd' // Your User ID
    ).then((response) => {
      console.log('Email sent successfully:', response)
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', message: '' }) // Reset form
      }, 3000)
    }).catch((error) => {
      console.error('Email send failed:', error)
      alert('Failed to send message. Please try again later.')
    })
  }

  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light text-slate-200 mb-8 tracking-wide">Contact</h2>
            <div className="w-16 h-px bg-slate-700 mx-auto"></div>
          </div>

          <div className="text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
                Ready to explore the universe of data together? Let's connect and discuss opportunities in machine
                learning, analytics, and research.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              <motion.a
                href="mailto:rahul.tak.business@gmail.com"
                className="block text-slate-200 hover:text-slate-400 transition-colors font-light"
                whileHover={{ y: -1 }}
              >
                rahul.tak.business@gmail.com
              </motion.a>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center space-x-8"
            >
              <motion.a
                href="https://www.linkedin.com/in/rahultak060/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-200 transition-colors font-light text-sm"
                whileHover={{ y: -1 }}
              >
                LinkedIn
              </motion.a>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-md mx-auto"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-4 py-2 bg-slate-800 text-slate-200 border border-slate-700 rounded focus:outline-none focus:border-blue-400"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full px-4 py-2 bg-slate-800 text-slate-200 border border-slate-700 rounded focus:outline-none focus:border-blue-400"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                rows={4}
                className="w-full px-4 py-2 bg-slate-800 text-slate-200 border border-slate-700 rounded focus:outline-none focus:border-blue-400"
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Rocket Animation */}
          {submitted && (
            <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
              <motion.div
                initial={{ y: 100, opacity: 1 }}
                animate={{ y: -window.innerHeight, opacity: 0 }}
                transition={{ duration: 2, ease: 'easeIn' }}
                className="w-16 h-32 bg-red-500 rounded-t-full relative" // Rocket shape
              >
                {/* Flames */}
                <motion.div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-r-[20px] border-b-[40px] border-b-orange-500 border-l-transparent border-r-transparent"
                  animate={{ scaleY: [1, 1.2, 1] }}
                  transition={{ duration: 0.2, repeat: Infinity }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-yellow-300 to-transparent opacity-50" /> {/* Starry trail */}
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute text-white font-bold text-xl"
              >
                Mission Accomplished!
              </motion.p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center pt-16 border-t border-slate-800"
          >
            <p className="text-slate-500 text-xs font-light">© 2025 Rahul Tak</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
