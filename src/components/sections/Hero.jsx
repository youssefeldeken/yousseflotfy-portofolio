import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react'

const floatVariants = {
  animate: {
    y: [0, -24, 0],
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
}

const floatVariants2 = {
  animate: {
    y: [0, -16, 0],
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 },
  },
}

export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-100" />

      {/* Radial glow center */}
      <div className="absolute inset-0 bg-gradient-radial from-accent-glow via-transparent to-transparent opacity-60" style={{ backgroundSize: '100% 100%', backgroundPosition: 'center 30%' }} />

      {/* Top-right ambient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />

      {/* Bottom-left ambient */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

      {/* Floating orbs */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-1/4 right-[15%] w-3 h-3 rounded-full bg-accent-primary/40 border border-accent-primary/60"
        style={{ boxShadow: '0 0 20px rgba(79,142,247,0.4)' }}
      />
      <motion.div
        variants={floatVariants2}
        animate="animate"
        className="absolute top-[60%] right-[25%] w-2 h-2 rounded-full bg-accent-secondary/40 border border-accent-secondary/60"
      />
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-[35%] left-[12%] w-1.5 h-1.5 rounded-full bg-accent-primary/30"
        style={{ animationDelay: '3s' }}
      />

      {/* Decorative lines */}
      <div className="absolute top-1/3 left-0 w-[1px] h-48 bg-gradient-to-b from-transparent via-accent-primary/20 to-transparent ml-12 hidden lg:block" />

      <div className="section-container relative z-10 py-20">
        <div className="max-w-3xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-bg-border bg-bg-card/50 backdrop-blur-sm mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-xs text-text-secondary">Available for opportunities</span>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-800 text-text-primary leading-[1.05] tracking-tight mb-3">
              Youssef
              <br />
              <span className="gradient-text">Ahmed Lotfy</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-mono text-sm text-accent-primary tracking-wide mb-6"
          >
            <span className="text-text-muted">{'>'}</span> CS Student · Cybersecurity Focus · Full Stack Developer
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-body text-lg text-text-secondary leading-relaxed max-w-xl mb-4"
          >
            Studying Computer Science at <span className="text-text-primary font-500">German International University</span>, 
            Cairo — specializing in cybersecurity, ethical hacking, and building secure full-stack applications.
          </motion.p>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-1.5 text-text-muted text-sm font-body mb-10"
          >
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
            Cairo, Egypt
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <motion.button
              onClick={() => handleScroll('#projects')}
              className="btn-primary"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(79,142,247,0.3)' }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.a
              href="/resume.pdf"
              download
              className="btn-outline"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <Download className="w-4 h-4" />
              Download CV
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex items-center gap-4"
          >
            <span className="text-text-muted text-xs font-mono">Find me on</span>
            <div className="h-[1px] w-8 bg-bg-border" />
            {[
              { icon: Github, href: 'https://github.com/', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-bg-border flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/40 transition-all"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="absolute bottom-12 right-8 hidden lg:flex flex-col gap-6"
        >
          {[
            { value: '5+', label: 'Projects Built' },
            { value: '2', label: 'Internships' },
            { value: '10+', label: 'Technologies' },
          ].map(({ value, label }) => (
            <div key={label} className="text-right">
              <div className="font-display text-2xl font-700 text-text-primary">{value}</div>
              <div className="font-body text-xs text-text-muted">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-text-muted">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-8 bg-gradient-to-b from-accent-primary/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
