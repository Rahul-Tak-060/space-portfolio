"use client"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { SectionDivider } from "@/components/section-divider"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 px-8 relative overflow-hidden">
      {/* Nebula overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(138,43,226,0.1),transparent_70%)] opacity-50 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light text-slate-200 mb-8 tracking-wide">About</h2>
            <div className="w-16 h-px bg-slate-700 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-slate-300 leading-relaxed font-light">
                I’m Rahul Tak, a Data Scientist and ML-focused Analytics professional with a Master’s in Business Intelligence & Analytics.
                I build end-to-end solutions from SQL-based data modeling and feature pipelines to model development,
                evaluation, and stakeholder-ready dashboards.
              </p>
              <p className="text-slate-300 leading-relaxed font-light">
                My recent work includes building and evaluating LLM/RAG prototypes for analytics workflows using rubric-based
                testing and failure-mode analysis to improve reliability. I’ve also developed a personal-finance intelligence
                agent trained on 50K+ transactions (91% F1) and delivered governed Power BI reporting (DAX, RLS, incremental refresh).
                I’m most interested in applied ML, time-series forecasting, and decision systems that drive measurable business impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-lg font-light text-slate-200 mb-3">Masters</h3>
                <p className="text-slate-400 text-sm font-light">MS Business Intelligence & Analytics</p>
                <p className="text-slate-500 text-sm font-light">Stevens Institute of Technology • 2023-2025</p>
              </div>
              <div>
                <h3 className="text-lg font-light text-slate-200 mb-3">Background</h3>
                <p className="text-slate-400 text-sm font-light">BTech Computer Engineering</p>
                <p className="text-slate-500 text-sm font-light">NMIMS MPSTME • 2018-2022</p>
              </div>
              <div>
                <h3 className="text-lg font-light text-slate-200 mb-3">Focus Areas</h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  Applied Machine Learning (classification, model evaluation, error analysis), LLM / RAG Systems (retrieval pipelines,
                  rubric-based evaluation, reliability), Time-Series Forecasting & Anomaly Detection, Analytics Engineering (SQL modeling,
                  star schema, feature-ready datasets, data quality), Experimentation & KPI Analytics (A/B testing fundamentals, metric
                  design, segmentation), BI Delivery (Power BI semantic models: DAX, RLS, incremental refresh)
                </p>
              </div>
            </motion.div>
          </div>

          {/* NEW: Download Resume Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center pt-12"
          >
            <h3 className="text-2xl font-light text-slate-200 mb-6">Download My Resume</h3>
            <a
              href="D:\VS_Code\python_practice\space-portfolio\public\RahulTak_Resume.pdf" // Update this path if your file has a different name/location
              download="RahulTak_Resume.pdf"
              className="inline-block bg-blue-500 text-white px-8 py-3 rounded hover:bg-blue-600 transition-colors font-light"
            >
              Download Resume (PDF)
            </a>
          </motion.div>

          <SectionDivider />
        </motion.div>
      </div>
    </section>
  )
}