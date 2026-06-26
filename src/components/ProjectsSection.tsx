import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

export default function ProjectsSection() {
  const { projects } = usePortfolio()

  const sorted = [...projects].sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0))

  return (
    <section id="projects" className="py-32 bg-[#0B0B0B]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight">
            Projects I've built.
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6">
          {sorted.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`sticky top-20 bg-[#111] border rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/15 ${
                project.highlight
                  ? 'border-[#C8F135]/20 shadow-[0_0_40px_rgba(200,241,53,0.05)]'
                  : 'border-white/6'
              }`}
              style={{ top: `${80 + i * 24}px` }}
            >
              {project.highlight && (
                <div className="px-6 pt-4 pb-0">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#C8F135] bg-[#C8F135]/8 border border-[#C8F135]/20 px-3 py-1.5 rounded-full">
                    ⭐ Featured Project
                  </span>
                </div>
              )}

              <div className={`grid ${project.highlight ? 'md:grid-cols-2' : 'md:grid-cols-[1fr_2fr]'} gap-0`}>
                <div
                  className="min-h-[200px] md:min-h-[300px] flex items-center justify-center bg-[#0d0d0d] border-r border-white/6 p-12"
                  style={{
                    background: project.highlight
                      ? 'radial-gradient(ellipse at center, rgba(200,241,53,0.06) 0%, #0d0d0d 70%)'
                      : 'radial-gradient(ellipse at center, rgba(168,85,247,0.05) 0%, #0d0d0d 70%)',
                  }}
                >
                  <div className="text-center">
                    <div className="text-7xl mb-4">{project.emoji}</div>
                    <div className="font-mono text-xs text-white/20 tracking-widest uppercase">
                      {project.year}
                    </div>
                  </div>
                </div>

                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="font-mono text-xs text-white/25 tracking-widest uppercase mb-3">
                    {String(i + 1).padStart(2, '0')} — {project.role}
                  </div>
                  <h3 className="font-syne font-black text-2xl md:text-3xl tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <div className="text-sm text-[#C8F135] font-medium mb-5">{project.subtitle}</div>
                  <p className="text-white/45 text-sm leading-relaxed mb-7 font-light max-w-lg">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.stack.map(tech => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#C8F135]/7 border border-[#C8F135]/18 rounded-full text-xs text-[#C8F135] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 accent-gradient-bg text-white font-syne font-bold text-sm px-5 py-2.5 rounded-full hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Github size={15} />
                      View Code
                    </a>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-white/12 text-white/60 hover:text-[#C8F135] hover:border-[#C8F135]/30 font-syne font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
