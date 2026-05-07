import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Shield, Code2, Network, Database } from 'lucide-react'

const interests = [
  { icon: Shield, label: 'Cybersecurity', desc: 'Ethical hacking & penetration testing' },
  { icon: Code2, label: 'Full Stack Dev', desc: 'MERN stack & scalable systems' },
  { icon: Network, label: 'Networking', desc: 'LAN/WAN infrastructure & protocols' },
  { icon: Database, label: 'ERP Systems', desc: 'Microsoft Dynamics & BI dashboards' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="about" className="py-28 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-label block mb-4">01. About</span>
            <h2 className="section-title max-w-2xl">
              Building at the intersection of{' '}
              <span className="gradient-text">security & engineering</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: text */}
            <div className="space-y-5">
              <motion.p variants={itemVariants} className="text-text-secondary font-body text-base leading-relaxed">
                I'm a Computer Science student at{' '}
                <span className="text-text-primary font-500">German International University (GIU)</span> in Cairo, 
                Egypt, with a specialized focus in Cybersecurity. My academic path has given me deep 
                foundations in secure systems design, network protocols, and vulnerability assessment.
              </motion.p>
              <motion.p variants={itemVariants} className="text-text-secondary font-body text-base leading-relaxed">
                Beyond security, I'm a hands-on full stack developer — I build everything from RESTful APIs 
                and database architectures to responsive frontend interfaces. I believe the best developers 
                understand security from the ground up, not as an afterthought.
              </motion.p>
              <motion.p variants={itemVariants} className="text-text-secondary font-body text-base leading-relaxed">
                My internship experiences at <span className="text-text-primary font-500">ElSewedy Electric</span> and{' '}
                <span className="text-text-primary font-500">Gulf Trading Group</span> gave me real-world exposure to 
                enterprise ERP systems, network infrastructure, and production deployments.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-2">
                {['Penetration Testing', 'MERN Stack', 'Kali Linux', 'System Hardening', 'Node.js', 'Python'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-lg bg-bg-card border border-bg-border text-text-secondary text-xs font-mono">
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right: interest cards */}
            <div className="grid grid-cols-2 gap-4">
              {interests.map(({ icon: Icon, label, desc }, i) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  className="card-glass p-5 group hover:border-accent-primary/30 transition-all duration-300 hover:shadow-glow-sm"
                  whileHover={{ y: -3 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center mb-4 group-hover:bg-accent-primary/15 transition-colors">
                    <Icon className="w-5 h-5 text-accent-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display font-600 text-text-primary text-sm mb-1">{label}</h3>
                  <p className="font-body text-text-muted text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
