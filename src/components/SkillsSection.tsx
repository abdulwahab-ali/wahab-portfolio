import { motion } from 'framer-motion'
import { usePortfolio } from '../hooks/usePortfolio'

export default function SkillsSection() {
  const { skills } = usePortfolio()

  return (
    <section id="skills" className="py-32 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight">
            What I work with.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.categories.map((cat, ci) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="bg-[#111] border border-white/6 rounded-2xl p-7 hover:border-white/12 transition-colors group"
            >
              <div className="font-mono text-[11px] text-[#C8F135] tracking-[3px] uppercase mb-5">
                {String(ci + 1).padStart(2, '0')} — {cat.name}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map(item => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 bg-white/4 border border-white/8 rounded-full text-sm text-white/70 font-medium hover:bg-[#C8F135]/10 hover:border-[#C8F135]/30 hover:text-[#C8F135] transition-all duration-200 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
