import { Github, Linkedin, Mail } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const { profile } = usePortfolio()

  return (
    <footer className="bg-[#080808] border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="font-syne font-black text-3xl hero-heading mb-3" style={{ fontSize: '2rem', letterSpacing: '-1px' }}>
            {profile.shortName}
          </div>
          <div className="font-mono text-xs text-white/30 mb-4">{profile.specialization}</div>
          <div className="font-mono text-xs text-white/25">{profile.location}</div>
        </div>

        <div>
          <ul className="flex flex-col gap-3">
            {navLinks.map(l => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-white/45 hover:text-[#C8F135] transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${profile.social.email}`}
              className="flex items-center gap-3 text-sm text-white/45 hover:text-[#C8F135] transition-colors group"
            >
              <Mail size={15} className="flex-shrink-0" />
              <span>{profile.social.email}</span>
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-white/45 hover:text-white transition-colors"
            >
              <Github size={15} className="flex-shrink-0" />
              <span>abdulwahab-ali</span>
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-white/45 hover:text-[#0077B5] transition-colors"
            >
              <Linkedin size={15} className="flex-shrink-0" />
              <span>abdul-wahab17</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6 px-6 py-5 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs text-white/25 font-mono">
          © {new Date().getFullYear()} Abdul Wahab Ali. All rights reserved.
        </span>
        <span className="text-xs text-white/20 font-mono">
          Built with React · TypeScript · Tailwind · Framer Motion
        </span>
      </div>
    </footer>
  )
}
