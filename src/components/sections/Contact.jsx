import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { Send, CheckCircle2, AlertCircle, Mail, MapPin, Linkedin } from 'lucide-react'
import api from '../../utils/api'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const inputClass = `
  w-full bg-bg-card border border-bg-border rounded-xl px-4 py-3 
  text-text-primary text-sm font-body placeholder:text-text-muted
  focus:outline-none focus:border-accent-primary/60 focus:ring-1 focus:ring-accent-primary/20
  transition-all duration-200
`

export default function Contact() {
  const { ref, isInView } = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    setStatus('loading')
    try {
      await api.post('/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Failed to send message. Please try again.')
    }
  }

  return (
    <section id="contact" className="py-28 relative bg-bg-secondary/50">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-label block mb-4">06. Contact</span>
            <h2 className="section-title">
              Let's <span className="gradient-text">Connect</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left: info */}
            <div className="lg:col-span-2 space-y-6">
              <motion.p variants={itemVariants} className="font-body text-text-secondary leading-relaxed text-base">
                I'm open to internship opportunities, freelance projects, and interesting collaborations. 
                Whether you have a question or just want to say hello — my inbox is always open.
              </motion.p>

              <motion.div variants={itemVariants} className="space-y-4 pt-2">
                {[
                  { icon: Mail, label: 'Email', value: 'youssefllotfyy@gmail.com', href: 'mailto:youssefllotfyy@gmail.com' },
                  { icon: MapPin, label: 'Location', value: 'Cairo, Egypt', href: null },
                  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/youssef', href: 'https://linkedin.com/' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-text-muted mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors" target="_blank" rel="noopener noreferrer">
                          {value}
                        </a>
                      ) : (
                        <p className="font-body text-sm text-text-secondary">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: form */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <div className="card-glass p-7">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-12 text-center gap-4"
                    >
                      <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7 text-green-400" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-display text-xl font-700 text-text-primary">Message sent!</h3>
                      <p className="font-body text-text-secondary text-sm max-w-xs">
                        Thanks for reaching out. I'll get back to you as soon as possible.
                      </p>
                      <motion.button
                        onClick={() => setStatus(null)}
                        className="btn-outline mt-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Send another
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-5"
                    >
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-mono text-xs text-text-muted mb-2">Name</label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={inputClass}
                            required
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-xs text-text-muted mb-2">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className={inputClass}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-xs text-text-muted mb-2">Message</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell me about your project or just say hello..."
                          rows={5}
                          className={`${inputClass} resize-none`}
                          required
                        />
                      </div>

                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2 text-red-400 text-sm font-body bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                          {errorMsg}
                        </motion.div>
                      )}

                      <motion.button
                        type="submit"
                        disabled={status === 'loading'}
                        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                        whileHover={{ scale: status === 'loading' ? 1 : 1.01, boxShadow: '0 0 30px rgba(79,142,247,0.3)' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {status === 'loading' ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
