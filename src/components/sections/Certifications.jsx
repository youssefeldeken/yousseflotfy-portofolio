import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Award, ExternalLink } from 'lucide-react'

const certifications = [
  {
    name: 'Cybersecurity Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    description: 'Foundational cybersecurity concepts, threat landscapes, and defensive strategies.',
    status: 'Completed',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    year: '2023',
    description: 'Core concepts in digital security, privacy, and attack prevention.',
    status: 'Completed',
  },
  {
    name: 'Python for Data Science',
    issuer: 'IBM / Coursera',
    year: '2023',
    description: 'Data manipulation, analysis, and visualization with Python.',
    status: 'Completed',
  },
  {
    name: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    year: '2023',
    description: 'Algorithm design, complexity analysis, and essential data structures in JS.',
    status: 'Completed',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Certifications() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="certifications" className="py-28 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-label block mb-4">05. Certifications</span>
            <h2 className="section-title">
              Credentials & <span className="gradient-text">Licenses</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {certifications.map((cert) => (
              <motion.div
                key={cert.name}
                variants={itemVariants}
                className="card-glass p-6 group hover:border-accent-primary/20 transition-all duration-300"
                whileHover={{ y: -3 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center shrink-0 group-hover:bg-accent-primary/15 transition-colors mt-0.5">
                    <Award className="w-5 h-5 text-accent-primary" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-display text-base font-600 text-text-primary leading-tight">{cert.name}</h3>
                      <span className="font-mono text-xs text-text-muted shrink-0">{cert.year}</span>
                    </div>
                    <p className="font-body text-sm text-accent-primary mb-2">{cert.issuer}</p>
                    <p className="font-body text-xs text-text-muted leading-relaxed">{cert.description}</p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs font-mono text-green-400">
                      <span className="w-1 h-1 rounded-full bg-green-400" />
                      {cert.status}
                    </span>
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
