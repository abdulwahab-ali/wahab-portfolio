import { motion } from 'framer-motion'
import { usePortfolio } from '../hooks/usePortfolio'

export default function ServicesSection() {
  const { services } = usePortfolio()

  return (
    <section id="services" className="py-32 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight">
            Services &amp; capabilities.
          </h2>
        </motion.div>

        <div className="flex flex-col divide-y divide-white/6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="py-10 grid md:grid-cols-[120px_1fr_1fr] gap-6 md:gap-10 items-start group hover:bg-white/[0.015] px-2 rounded-xl transition-colors"
            >
              <div className="font-syne font-black text-5xl text-white/8 group-hover:text-[#C8F135]/20 transition-colors">
                {svc.number}
              </div>
              <div>
                <h3 className="font-syne font-bold text-xl mb-3 group-hover:text-[#C8F135] transition-colors">
                  {svc.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed font-light">
                  {svc.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {svc.items.map(item => (
                  <span
                    key={item}
                    className="px-3 py-1.5 bg-white/4 border border-white/8 rounded-full text-xs text-white/55 font-mono"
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
