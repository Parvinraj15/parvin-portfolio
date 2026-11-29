import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import Logo from './Logo'
import ThemeSwitcher from './ThemeSwitcher'

const navLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

const Navbar = () => {
  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [activeSection,  setActiveSection]  = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0,    opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-transparent'
      }`}
      style={scrolled ? { background: 'var(--bg-glass)' } : undefined}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between h-[72px]">

          {/* ── Logo ── */}
          <button onClick={() => handleClick('#home')} className="group flex items-center gap-2 focus:outline-none">
            <motion.div
              whileHover={{ rotate: [0, -5, 5, 0], scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl overflow-hidden shadow-[0_0_16px_rgba(var(--accent-rgb),0.25)] group-hover:shadow-[0_0_28px_rgba(var(--accent-rgb),0.45)] transition-shadow duration-300"
            >
              <Logo size={40} />
            </motion.div>
            <span className="font-space font-bold text-lg tracking-wide">
              <span className="text-white">M.</span>
              <span className="gradient-text"> PARVIN</span>
            </span>
          </button>

          {/* ── Desktop Nav ── */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-2xl px-3 py-2 backdrop-blur-sm">
            {navLinks.map(link => {
              const active = activeSection === link.href.slice(1)
              return (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 focus:outline-none"
                >
                  {active && (
                    <motion.span
                      layoutId="navPill"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.16), rgba(var(--accent2-rgb), 0.12))',
                        border: '1px solid rgba(var(--accent-rgb), 0.28)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    className="relative z-10 transition-colors duration-200"
                    style={{ color: active ? 'var(--accent-soft)' : '#A0AAB8' }}
                  >
                    {link.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* ── Right side ── */}
          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Parvin_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                boxShadow: '0 0 20px rgba(var(--accent-rgb), 0.3)',
              }}
            >
              <Download size={15} />
              Resume
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="md:hidden w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-[#A0AAB8] hover:text-white hover:border-white/20 transition-all"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{   rotate:  90,  opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{   opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/[0.06] backdrop-blur-2xl"
            style={{ background: 'var(--bg-glass)' }}
          >
            <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map(link => {
                const active = activeSection === link.href.slice(1)
                return (
                  <button
                    key={link.href}
                    onClick={() => handleClick(link.href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all"
                    style={
                      active
                        ? { color: 'var(--accent-soft)', background: 'rgba(var(--accent-rgb), 0.1)' }
                        : { color: '#A0AAB8' }
                    }
                  >
                    {link.label}
                  </button>
                )
              })}
              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Parvin_Resume.pdf"
                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
