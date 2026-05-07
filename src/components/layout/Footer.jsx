import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Shield, ArrowUp } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:youssefllotfyy@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-bg-border bg-bg-secondary">
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-primary/10 border border-accent-primary/30 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.5} />
            </div>
            <span className="font-display font-700 text-text-primary">
              YAL<span className="text-accent-primary">.</span>
            </span>
          </div>

          {/* Center text */}
          <p className="text-text-muted text-sm font-body text-center">
            © {new Date().getFullYear()} Youssef Ahmed Lotfy. Built with React & Node.js.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-bg-border flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/40 transition-all duration-200"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </motion.a>
            ))}

            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-9 h-9 rounded-lg border border-bg-border flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/40 transition-all duration-200 ml-2"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
