import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'
import SocialLinks from './SocialLinks'

export default function HeroSection() {
  const { profile } = usePortfolio()

  return (
    <section
      id="home"
      className="relative min-h-screen pt-[72px] hero-container overflow-hidden bg-[#0B0B0B]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(200,241,53,0.04),transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(200,241,53,1) 1px,transparent 1px),linear-gradient(90deg,rgba(200,241,53,1) 1px,transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-24 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C8F135]/25 bg-[#C8F135]/8 text-[#C8F135] text-sm font-medium mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-[#C8F135] animate-pulse" />
          Open to internship &amp; junior developer roles
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-2"
        >
          <span className="font-syne text-white/35 text-xl font-medium tracking-widest uppercase">
            Hi, I'm
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-heading font-syne font-black mb-6 relative z-10"
        >
          {profile.shortName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative z-20 mb-8 -mt-8"
        >
          <div className="relative mx-auto w-52 h-52 md:w-64 md:h-64">
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#C8F135]/40 shadow-[0_0_60px_rgba(200,241,53,0.15),0_0_0_6px_rgba(200,241,53,0.06)]">
              <img
                src="/wahab.jpg"
                alt="Abdul Wahab"
                className="w-full h-full object-cover"
                style={{ objectPosition: '60% 18%' }}
              />
            </div>
            <span className="absolute bottom-3 right-3 w-4 h-4 rounded-full bg-[#C8F135] border-2 border-[#0B0B0B] shadow-lg" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-syne font-bold text-xl md:text-2xl text-white/70 mb-4 tracking-tight"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/40 text-base md:text-lg max-w-xl mb-10 font-light"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <a
            href="#projects"
            className="accent-gradient-bg text-white font-syne font-bold text-sm px-7 py-3.5 rounded-full hover:opacity-90 hover:-translate-y-1 transition-all duration-200 shadow-lg"
          >
            View My Work →
          </a>
          <a
            href="#contact"
            className="border border-white/15 text-white font-syne font-semibold text-sm px-7 py-3.5 rounded-full hover:border-[#C8F135]/50 hover:text-[#C8F135] hover:-translate-y-1 transition-all duration-200"
          >
            Let's Talk
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <SocialLinks />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25"
        >
          <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-3 gap-px border-t border-white/6">
        {[
          { num: '100%', label: 'Self-Taught' },
          { num: 'MERN', label: 'Stack' },
          { num: 'Open', label: 'To Work' },
        ].map(({ num, label }) => (
          <div key={label} className="py-8 px-6 text-center border-r border-white/6 last:border-r-0">
            <div className="font-syne font-black text-3xl text-[#C8F135] mb-1">{num}</div>
            <div className="text-white/35 text-xs font-mono uppercase tracking-widest">{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
