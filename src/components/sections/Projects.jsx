import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { ExternalLink, Github, Lock, Smartphone, Calendar, ShoppingCart, Globe } from 'lucide-react'

const projects = [
  {
    name: 'HR Management System',
    description: 'Enterprise-grade HR platform built with the MERN stack featuring JWT authentication, role-based access control, and comprehensive employee lifecycle management.',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express'],
    tags: ['MERN', 'Auth', 'RBAC'],
    icon: Lock,
    featured: true,
    github: '#',
    live: '#',
  },
  {
    name: 'Masarify Expense Tracker',
    description: 'Cross-platform Flutter mobile app with analytics dashboards, offline-first SQLite support, and real-time spend categorization.',
    tech: ['Flutter', 'Dart', 'SQLite', 'Charts'],
    tags: ['Mobile', 'Analytics', 'Offline-First'],
    icon: Smartphone,
    featured: false,
    github: '#',
    live: null,
  },
  {
    name: 'Event Reservation Platform',
    description: 'Full-featured ticketing system with real-time seat management, secure authentication, and an admin dashboard for event organizers.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    tags: ['Real-time', 'Auth', 'Admin'],
    icon: Calendar,
    featured: true,
    github: '#',
    live: '#',
  },
  {
    name: 'E-Commerce Store',
    description: 'Production-ready MERN e-commerce platform with full cart management, Stripe checkout integration, and order tracking.',
    tech: ['React', 'Redux', 'Node.js', 'MongoDB', 'Stripe'],
    tags: ['MERN', 'Payments', 'Redux'],
    icon: ShoppingCart,
    featured: false,
    github: '#',
    live: '#',
  },
  {
    name: 'GTG Corporate Website',
    description: 'Responsive production website built and deployed during the Gulf Trading Group internship. Fully responsive with a modern design system.',
    tech: ['HTML/CSS', 'JavaScript', 'Responsive'],
    tags: ['Production', 'Internship'],
    icon: Globe,
    featured: false,
    github: null,
    live: '#',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Projects() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section id="projects" className="py-28 relative bg-bg-secondary/50">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-label block mb-4">04. Projects</span>
            <h2 className="section-title">
              Things I've <span className="gradient-text">Built</span>
            </h2>
          </motion.div>

          {/* Featured projects (larger) */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {projects.filter(p => p.featured).map((project, i) => {
              const Icon = project.icon
              return (
                <motion.div
                  key={project.name}
                  variants={itemVariants}
                  className="card-glass p-7 group hover:border-accent-primary/25 transition-all duration-300"
                  whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center group-hover:bg-accent-primary/15 transition-colors">
                      <Icon className="w-5 h-5 text-accent-primary" strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <motion.a href={project.github} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg border border-bg-border flex items-center justify-center text-text-muted hover:text-text-primary hover:border-bg-border/80 transition-all"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </motion.a>
                      )}
                      {project.live && (
                        <motion.a href={project.live} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg border border-bg-border flex items-center justify-center text-text-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all"
                          whileHover={{ scale: 1.05 }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-700 text-text-primary mb-2">{project.name}</h3>
                  <p className="font-body text-text-secondary text-sm leading-relaxed mb-5">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="font-mono text-xs text-text-muted">{t}</span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Other projects (smaller) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.filter(p => !p.featured).map((project) => {
              const Icon = project.icon
              return (
                <motion.div
                  key={project.name}
                  variants={itemVariants}
                  className="card-glass p-5 group hover:border-accent-primary/20 transition-all duration-300"
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-accent-primary/10 border border-accent-primary/15 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-accent-primary" strokeWidth={1.5} />
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          className="text-text-muted hover:text-text-primary transition-colors">
                          <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer"
                          className="text-text-muted hover:text-accent-primary transition-colors">
                          <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-base font-700 text-text-primary mb-2">{project.name}</h3>
                  <p className="font-body text-text-muted text-xs leading-relaxed mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-accent-muted/30 border border-accent-primary/10 text-accent-secondary text-xs font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
