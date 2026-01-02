// Updated components/skills.tsx (normal display: simple grid layout for clean readability)

"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "R", "SQL", "MATLAB", "Automation Scripts"],
  },
  {
    title: "Machine Learning",
    skills: ["XGBoost", "LightGBM", "TensorFlow", "PyTorch", "Scikit-Learn"],
  },
  {
    title: "Statistical Modeling",
    skills: ["Time-Series Analysis", "Bayesian Inference", "Monte Carlo Simulations", "Portfolio Optimization"],
  },
  {
    title: "Big Data & Cloud",
    skills: ["GCP (BigQuery, Dataflow)", "Snowflake", "Apache Spark", "Databricks", "AWS"],
  },
  {
    title: "Visualization",
    skills: ["Tableau", "Power BI", "Plotly", "Streamlit", "Seaborn", "Matplotlib"],
  },
  {
    title:"Data Science Workflow",
    skills:["Data Wrangling", "EDA", "Feature Engineering", "Model Evaluation", "A/B Testing"]
  }
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-32 px-8 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light text-slate-200 mb-8 tracking-wide">Skills</h2>
            <div className="w-16 h-px bg-slate-700 mx-auto mb-8"></div>
            <p className="text-slate-400 font-light max-w-2xl mx-auto">
              Technical expertise spanning the data science universe
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8"> {/* Simple grid: 3 columns on medium+ screens */}
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <motion.div
                    className="w-2 h-2 bg-blue-400 rounded-full mr-3"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 2 + index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <h3 className="text-slate-200 font-light text-lg">{category.title}</h3>
                </div>

                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + skillIndex * 0.05 }}
                      className="text-slate-400 text-sm font-light"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
