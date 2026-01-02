// components/projects.tsx (cosmic card updates)
"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const projects = [
  {
    title: "CHIEAC ORION AI Model & Executive Dashboards",
    type: "BI / Data Analytics Project",
    description:
      "Built a dimensional model (facts + dimensions) and a Power BI semantic layer to consolidate reporting into executive-ready dashboards with governed access. Implemented incremental refresh and RLS to keep dashboards scalable and secure.",
    achievement: "Consolidated 12+ legacy reports into 3 executive dashboards used weekly by leadership.",
    tags: ["Power BI", "DAX","Dimensional Modeling", "Python"],

  },
  {
    title: "FinanceFlow Intelligence Agent",
    type: "Financial Analytics + GenAI Project",
    description: "Developed a personal-finance intelligence agent that ingests multi-bank transaction data, categorizes spend, and surfaces actionable insights. Added retrieval controls and output constraints to improve answer reliability and reduce unsupported claims.",
    achievement: "Trained on 50K+ transactions; achieved 91% F1, reduced manual review by 8 hrs/month, and identified ~$900/month in duplicate/dormant charges.",
    tags: ["GenAI APIs", "Classification", "Financial Analytics", "ETL"],
  },
  {
    title: "Insurance Premium Analysis",
    type: "Analytics Project",
    description:
      "Predictive modeling of U.S. insurance premium trends using XGBoost and Random Forest with SHAP explainability",
    achievement: "Actionable insights through explainable AI",
    tags: ["XGBoost", "Random Forest", "SHAP"],
  },
  {
    title: "Neural Network Visualization",
    type: "Ongoing Research",
    description:
      "Interactive visualization tool demonstrating the impact of weight pruning and quantization on model accuracy",
    achievement: "React + PyTorch with LLM explainability",
    tags: ["React", "PyTorch", "Visualization"],
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-32 px-8 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light text-slate-200 mb-8 tracking-wide">Projects</h2>
            <div className="w-16 h-px bg-slate-700 mx-auto mb-8"></div>
            <p className="text-slate-400 font-light max-w-2xl mx-auto">
              Research and projects exploring the frontiers of data science
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ rotate: 5, scale: 1.05, boxShadow: '0 0 20px rgba(138, 43, 226, 0.5)' }} // Cosmic hover
                className="group"
              >
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <motion.div
                          className="w-2 h-2 bg-blue-400 rounded-full mr-3"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.8, 1, 0.8],
                          }}
                          transition={{
                            duration: 2 + index * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                        <h3 className="text-slate-200 font-light text-lg group-hover:text-slate-100 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <p className="text-slate-400 text-sm font-light mb-1">{project.type}</p>
                      {project.journal && (
                        <p className="text-slate-500 text-xs font-light italic mb-3">{project.journal}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm font-light leading-relaxed mb-4">{project.description}</p>

                  <p className="text-slate-400 text-xs font-light mb-4 italic">{project.achievement}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-slate-700/50 text-slate-400 rounded text-xs font-light border border-slate-600/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}