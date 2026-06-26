import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const { profile } = usePortfolio()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-white/8' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <span className="font-syne font-black text-xl tracking-tight">
          AW<span className="text-[#C8F135]">.</span>
        </span>

        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-white/50 hover:text-white transition-colors duration-200 relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C8F135] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.social.email}`}
          className="hidden md:inline-flex accent-gradient-bg text-white text-sm font-bold font-syne px-5 py-2.5 rounded-full hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
        >
          Hire Me
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#111] border-t border-white/6 px-6 py-4 flex flex-col gap-1">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm text-white/60 hover:text-[#C8F135] border-b border-white/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.social.email}`}
            className="mt-3 accent-gradient-bg text-white text-sm font-bold font-syne px-5 py-3 rounded-full text-center"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
