import { usePortfolio } from '../hooks/usePortfolio'

export default function TestimonialsSection() {
  const { testimonials } = usePortfolio()

  if (testimonials.length === 0) return null

  const doubled = [...testimonials, ...testimonials]

  return (
    <section className="py-24 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight">
          What people say.
        </h2>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-track">
          {doubled.map((t, i) => (
            <div
              key={`${t.id}-${i}`}
              className="flex-shrink-0 w-[360px] mx-4 bg-[#111] border border-white/6 rounded-2xl p-7 hover:border-white/12 transition-colors"
            >
              <div className="flex items-start gap-3 mb-5">
                <span className="text-2xl">{t.emoji}</span>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-syne font-black text-sm flex-shrink-0"
                  style={{ background: t.avatarColor + '22', border: `1px solid ${t.avatarColor}44` }}
                >
                  <span style={{ color: t.avatarColor }}>{t.name[0]}</span>
                </div>
              </div>
              <blockquote className="text-white/60 text-sm italic leading-relaxed mb-6 font-light">
                "{t.quote}"
              </blockquote>
              <div>
                <div className="font-syne font-bold text-sm text-white uppercase tracking-wider">{t.name}</div>
                <div className="font-mono text-xs text-white/30 mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
