import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const skillGroups = [
  {
    category: 'Programming Languages',
    skills: ['JavaScript', 'Python', 'Java', 'C++', 'C#', 'HTML/CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Flutter', 'Redux'],
  },
  {
    category: 'Cybersecurity',
    skills: ['Penetration Testing', 'Kali Linux', 'Nmap', 'Vulnerability Assessment', 'System Hardening'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'Power BI', 'Microsoft Dynamics ERP', 'MySQL'],
  },
  {
    category: 'Networking',
    skills: ['LAN/WAN', 'TCP/IP', 'IP Camera Systems', 'Router/Switch Config'],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Skills() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="skills" className="py-28 relative bg-bg-secondary/50">
      {/* Subtle divider lines */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-label block mb-4">02. Skills</span>
            <h2 className="section-title">
              Technical <span className="gradient-text">Arsenal</span>
            </h2>
          </motion.div>

          <div className="space-y-10">
            {skillGroups.map(({ category, skills }) => (
              <motion.div key={category} variants={itemVariants}>
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-mono text-xs text-text-muted">{category}</span>
                  <div className="flex-1 h-[1px] bg-bg-border" />
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.05 * i, duration: 0.3 }}
                      whileHover={{ scale: 1.03, borderColor: 'rgba(79,142,247,0.5)' }}
                      className="px-4 py-2 rounded-xl bg-bg-card border border-bg-border text-text-secondary text-sm font-body cursor-default transition-all duration-200 hover:text-text-primary hover:shadow-glow-sm"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
