import { motion } from 'framer-motion'
import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react'
import Logo from './Logo'

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/parvin-m-37359236b/', label: 'LinkedIn' },
  { icon: Github,   href: 'https://github.com/Parvinraj15', label: 'GitHub' },
  { icon: Mail,     href: 'mailto:parvinbavin145@gmail.com', label: 'Email' },
]

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/[0.05]">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/40 to-transparent" />

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Logo + tagline */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <Logo size={36} />
            <span className="font-outfit font-bold text-xl tracking-wide">
              <span className="text-white">M.</span>
              <span className="gradient-text"> PARVIN</span>
            </span>
          </div>
          <p className="text-[#A0AAB8] text-sm font-medium mb-2">Java Full Stack Developer</p>
          <p className="text-[#A0AAB8]/60 text-sm italic">
            "Building the future, one line of code at a time."
          </p>
        </div>

        {/* Socials */}
        <div className="flex justify-center gap-4 mb-10">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-[#A0AAB8] hover:text-[#00D4FF] hover:border-[#00D4FF]/30 hover:shadow-[0_0_16px_rgba(0,212,255,0.2)] transition-all duration-300"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* Back to top */}
        <div className="flex justify-center mb-8">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[#A0AAB8] hover:text-[#00D4FF] text-sm transition-colors"
          >
            <ArrowUp size={15} className="group-hover:-translate-y-1 transition-transform" />
            Back to Top
          </button>
        </div>

        <p className="text-center text-[#A0AAB8]/40 text-xs">
          Copyright &copy; 2026 M. Parvin. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
