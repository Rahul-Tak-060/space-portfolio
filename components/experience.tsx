"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "Data Scientist",
    company: "Chicago Education Advocacy Cooperative (ChiEAC)",
    period: "Aug 2025 – Present",
    location: "Remote, USA",
    description: "Built GenAI-enabled BI workflows and executive dashboards for stakeholder decision support",
    highlights: [
      "Built a BI assistant POC using LangChain + RAG over a star-schema warehouse to answer stakeholder questions with citations.",
      "Converted legacy SQL and 12+ static reports into DAX-backed Power BI dashboards with incremental refresh and RLS.",
      "Designed an evaluation harness for weekly model comparisons (GPT-4o/Claude/Llama) using rubric scoring and adjudication notes.",
      "Aligned KPI definitions and added “explain” tooltips informed by model failure analysis.",
      "Documented key LLM failure modes (filter hallucinations, date mismatches, KPI misdefinitions) and mitigation steps.",
    ],
  },
  {
    title: "AI Trainer — Business Expert (Data Science)",
    company: "Handshake AI",
    period: "Oct 2025 – Present",
    location: "Remote, USA",
    description: "Evaluated and improved LLM performance on domain-specific analytics and data science tasks.",
    highlights: [
      "Developed domain-specific prompts to assess LLM performance in data science scenarios.",
      "Reviewed outputs for scientific accuracy, clarity, and depth; provided structured feedback for improvement.",
      "Contributed feedback to improve model understanding of complex Human Reinforcement Learning concepts.",
    ],
  },
  {
    title: "Business Analyst",
    company: "Tech Buddies IT Pvt Ltd",
    period: "2022–2023",
    location: "Noida, India",
    description: "Delivered BI reporting and marketing analytics to improve performance tracking and ROI.",
    highlights: [
      "Built and maintained Power BI reports for sales/marketing to monitor product performance.",
      "Automated refresh workflows, reducing report preparation time by 50%.",
      "Partnered with Marketing to refine segmentation and reporting cadence, contributing to a 15% improvement in campaign ROI.",
    ],
  },
    {
    title: "Business Analyst",
    company: "HCL",
    period: "2019–2022",
    location: "Noida, India",
    description: "Performed analytics, improved reporting quality, and strengthened UAT outcomes.",
    highlights: [
      "Conducted analysis using Excel, SQL, and Google Data Studio to identify trends and bottlenecks.",
      "Implemented structured data validation and quality checks, reducing reporting errors by 30%.",
      "Partnered with Marketing to refine segmentation and reporting cadence, contributing to a 15% improvement in campaign ROI.",
      "Partnered with QA teams to validate UAT scenarios, reducing defect leakage by 20%.",
    ],
  },
];


export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-32 px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-light text-slate-200 mb-8 tracking-wide">Experience</h2>
            <div className="w-16 h-px bg-slate-700 mx-auto"></div>
          </div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="border-l border-slate-700 pl-8 ml-4"
              >
                <div className="relative">
                  <motion.div
                    className="absolute -left-10 top-2 w-2 h-2 bg-blue-400 rounded-full"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 2 + index * 0.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-light text-slate-200 mb-1">{exp.title}</h3>
                      <p className="text-slate-300 font-light">{exp.company}</p>
                      <p className="text-slate-500 text-sm font-light italic mb-3">{exp.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 text-sm font-light">{exp.period}</p>
                      <p className="text-slate-500 text-sm font-light">{exp.location}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {exp.highlights.map((highlight, hIndex) => (
                      <p key={hIndex} className="text-slate-400 text-sm font-light leading-relaxed">
                        • {highlight}
                      </p>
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
