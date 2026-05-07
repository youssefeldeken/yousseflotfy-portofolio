import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
  {
    company: 'ElSewedy Electric',
    role: 'IT & ERP Intern',
    period: '2024',
    type: 'Internship',
    description:
      'Contributed to enterprise-level IT operations within one of Egypt\'s leading industrial conglomerates.',
    achievements: [
      'Managed and optimized Microsoft Dynamics ERP system workflows across departments',
      'Built interactive Power BI dashboards to streamline financial and operational reporting',
      'Improved data pipeline efficiency, reducing manual reporting time significantly',
      'Strengthened ERP access controls and security policies to safeguard sensitive records',
    ],
    tags: ['Microsoft Dynamics', 'Power BI', 'ERP', 'Data Analysis'],
  },
  {
    company: 'Gulf Trading Group',
    role: 'Network Development Intern',
    period: '2023',
    type: 'Internship',
    description:
      'Led end-to-end network infrastructure deployment and digital presence development for a regional trading company.',
    achievements: [
      'Designed and deployed complete LAN infrastructure across company premises',
      'Configured enterprise-grade routers, switches, and network security policies',
      'Installed and commissioned an IP camera surveillance system for 3 locations',
      'Developed and launched the company\'s official corporate website',
    ],
    tags: ['LAN/WAN', 'Network Config', 'IP Cameras', 'Web Development'],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Experience() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="experience" className="py-28 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-label block mb-4">03. Experience</span>
            <h2 className="section-title">
              Where I've <span className="gradient-text">Worked</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-primary/30 via-accent-primary/10 to-transparent hidden lg:block ml-7" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  variants={itemVariants}
                  className="lg:pl-20 relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 w-[15px] h-[15px] rounded-full border-2 border-accent-primary bg-bg-primary hidden lg:flex items-center justify-center ml-[7px]">
                    <div className="w-[5px] h-[5px] rounded-full bg-accent-primary" />
                  </div>

                  <motion.div
                    className="card-glass p-7 hover:border-accent-primary/20 transition-all duration-300"
                    whileHover={{ y: -2, boxShadow: '0 8px 40px rgba(0,0,0,0.4)' }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-accent-primary bg-accent-primary/10 px-2 py-0.5 rounded">{exp.type}</span>
                        </div>
                        <h3 className="font-display text-xl font-700 text-text-primary">{exp.company}</h3>
                        <p className="font-body text-text-secondary text-sm flex items-center gap-1.5 mt-1">
                          <Briefcase className="w-3.5 h-3.5" strokeWidth={1.5} />
                          {exp.role}
                        </p>
                      </div>
                      <span className="flex items-center gap-1.5 font-mono text-xs text-text-muted shrink-0">
                        <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-text-secondary text-sm font-body mb-5 leading-relaxed">{exp.description}</p>

                    <ul className="space-y-2.5 mb-6">
                      {exp.achievements.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-text-secondary text-sm font-body">
                          <span className="text-accent-primary font-mono mt-0.5 shrink-0">→</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-accent-muted/30 border border-accent-primary/15 text-accent-secondary text-xs font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
