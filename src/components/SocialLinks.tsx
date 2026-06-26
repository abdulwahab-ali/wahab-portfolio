import { Github, Linkedin, Mail } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'

interface Props {
  className?: string
  iconSize?: number
}

export default function SocialLinks({ className = '', iconSize = 18 }: Props) {
  const { profile } = usePortfolio()

  const socials = [
    { href: profile.social.github, icon: Github, label: 'GitHub' },
    { href: profile.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: `mailto:${profile.social.email}`, icon: Mail, label: 'Email' },
  ].filter(s => s.href)

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map(({ href, icon: Icon, label }) => (
        <a
          key={label}
          href={href}
          target={label !== 'Email' ? '_blank' : undefined}
          rel="noreferrer"
          aria-label={label}
          className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/50 hover:text-[#C8F135] hover:border-[#C8F135]/40 hover:-translate-y-1 transition-all duration-200"
        >
          <Icon size={iconSize} />
        </a>
      ))}
    </div>
  )
}
