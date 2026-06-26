import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Zap, Code2 } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

export default function AboutSection() {
  const { profile } = usePortfolio()

  const facts = [
    { icon: GraduationCap, label: 'Education', value: 'Software Engineering Student' },
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: Zap, label: 'Focus', value: 'AI · Machine Learning · Full-Stack' },
    { icon: Code2, label: 'Looking For', value: 'Internship / Junior Role' },
  ]

  return (
    <section id="about" className="py-32 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-syne font-black text-4xl md:text-5xl leading-tight tracking-tight mb-8">
                Building software<br />
                <span className="accent-gradient">that matters.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed mb-6 font-light">
                {profile.bio}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="bg-[#141414] border border-white/6 rounded-xl p-4 hover:border-[#C8F135]/20 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={14} className="text-[#C8F135]" />
                      <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{label}</span>
                    </div>
                    <div className="text-sm font-medium text-white/80">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111] border border-white/6 rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3.5 bg-[#1a1a1a] border-b border-white/6">
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
                <span className="ml-3 font-mono text-xs text-white/30">wahab.ts</span>
              </div>
              <pre className="p-6 font-mono text-[13px] leading-[1.9] overflow-x-auto">
                <code>
                  <span className="text-[#C792EA]">const</span>
                  <span className="text-[#82AAFF]"> wahab</span>
                  <span className="text-white/60"> = </span>
                  <span className="text-white">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">name</span>
                  <span className="text-white/60">: </span>
                  <span className="text-[#C8F135]">"Abdul Wahab Ali"</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">role</span>
                  <span className="text-white/60">: </span>
                  <span className="text-[#C8F135]">"SE Student"</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">location</span>
                  <span className="text-white/60">: </span>
                  <span className="text-[#C8F135]">"Pakistan 🇵🇰"</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">interests</span>
                  <span className="text-white/60">: </span>
                  <span className="text-white">[</span>
                  {'\n'}
                  {'    '}
                  <span className="text-[#C8F135]">"AI"</span>
                  <span className="text-white/40">, </span>
                  <span className="text-[#C8F135]">"Machine Learning"</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'    '}
                  <span className="text-[#C8F135]">"Full-Stack Dev"</span>
                  {'\n'}
                  {'  '}
                  <span className="text-white">]</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">stack</span>
                  <span className="text-white/60">: </span>
                  <span className="text-white">[</span>
                  <span className="text-[#C8F135]">"React"</span>
                  <span className="text-white/40">, </span>
                  <span className="text-[#C8F135]">"Node"</span>
                  <span className="text-white/40">, </span>
                  <span className="text-[#C8F135]">"MongoDB"</span>
                  <span className="text-white">]</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">available</span>
                  <span className="text-white/60">: </span>
                  <span className="text-[#C792EA]">true</span>
                  <span className="text-white/40">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-[#7fdbca]">hire</span>
                  <span className="text-white/60">: </span>
                  <span className="text-white/40">() =&gt; </span>
                  <span className="text-[#C8F135]">"wahab.dev17@gmail.com"</span>
                  {'\n'}
                  <span className="text-white">{'}'}</span>
                  <span className="text-white/40">;</span>
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
