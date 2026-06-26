import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Copy, Check } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

export default function ContactSection() {
  const { profile } = usePortfolio()
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  function copyEmail() {
    navigator.clipboard.writeText(profile.social.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="py-32 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight mb-6">
            Let's build something<br />
            <span className="accent-gradient">together.</span>
          </h2>
          <p className="text-white/40 text-base max-w-xl leading-relaxed font-light">
            I'm actively looking for internship opportunities and junior developer roles. If you have an opening or just want to talk tech — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col gap-4 mb-10">
              <div className="flex items-center gap-4 p-4 bg-[#111] border border-white/6 rounded-xl group hover:border-white/12 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#C8F135]/8 border border-[#C8F135]/18 flex items-center justify-center text-[#C8F135] flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[10px] text-white/25 uppercase tracking-widest mb-1">Email</div>
                  <a href={`mailto:${profile.social.email}`} className="text-sm text-white/70 hover:text-[#C8F135] transition-colors truncate block">
                    {profile.social.email}
                  </a>
                </div>
                <button onClick={copyEmail} className="text-white/25 hover:text-[#C8F135] transition-colors flex-shrink-0" aria-label="Copy email">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 bg-[#111] border border-white/6 rounded-xl hover:border-white/12 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/4 border border-white/8 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white/15 transition-colors flex-shrink-0">
                  <Github size={18} />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-white/25 uppercase tracking-widest mb-1">GitHub</div>
                  <div className="text-sm text-white/70 group-hover:text-white transition-colors">abdulwahab-ali</div>
                </div>
              </a>

              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 bg-[#111] border border-white/6 rounded-xl hover:border-white/12 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/4 border border-white/8 flex items-center justify-center text-white/50 group-hover:text-[#0077B5] group-hover:border-[#0077B5]/30 transition-colors flex-shrink-0">
                  <Linkedin size={18} />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-white/25 uppercase tracking-widest mb-1">LinkedIn</div>
                  <div className="text-sm text-white/70 group-hover:text-white transition-colors">abdul-wahab17</div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="bg-[#111] border border-white/6 rounded-2xl p-8 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/40 font-medium">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#C8F135]/40 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-white/40 font-medium">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#C8F135]/40 transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-white/40 font-medium">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship Opportunity"
                  className="bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#C8F135]/40 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-white/40 font-medium">Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  placeholder="Tell me about the role or project..."
                  required
                  className="bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#C8F135]/40 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full accent-gradient-bg text-white font-syne font-bold text-sm py-3.5 rounded-xl hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
              >
                {sent ? '✓ Message Sent!' : 'Send Message →'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
