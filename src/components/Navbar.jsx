import { useState, useEffect, useRef, useCallback } from 'react'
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
  const [scrolled,      setScrolled]      = useState(false)
  const [mobileOpen,    setMobileOpen]    = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      if (nearBottom) {
        setActiveSection('contact')
        return
      }

      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape or outside pointer interaction
  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [mobileOpen])

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault()
    const id = href.slice(1)
    setActiveSection(id)
    setMobileOpen(false)

    const target = document.getElementById(id)
    if (!target) return

    const navHeight = headerRef.current?.offsetHeight || 72
    const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navHeight)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Defer smooth scroll to the next animation frame so closing the mobile menu
    // never interrupts or cancels the browser scroll animation.
    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: targetTop,
        behavior: prefersReduced ? 'auto' : 'smooth',
      })
    })

    if (window.location.hash !== href) {
      window.history.replaceState(null, '', href)
    }
  }, [])

  const showGlass = scrolled || mobileOpen

  return (
    <motion.header
      ref={headerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 touch-manipulation ${
        showGlass
          ? 'backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-black/25 backdrop-blur-md md:bg-transparent md:backdrop-blur-none'
      }`}
      style={{
        background: showGlass ? 'var(--bg-glass)' : undefined,
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <nav aria-label="Primary" className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-[72px]">

          {/* ── Logo ── */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2 min-h-[44px] py-1 pr-2 rounded-xl focus:outline-none touch-manipulation"
          >
            <motion.div
              whileHover={{ rotate: [0, -5, 5, 0], scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl overflow-hidden shadow-[0_0_16px_rgba(var(--accent-rgb),0.25)] group-hover:shadow-[0_0_28px_rgba(var(--accent-rgb),0.45)] transition-shadow duration-300"
            >
              <Logo size={40} />
            </motion.div>
            <span className="font-space font-bold text-lg tracking-wide whitespace-nowrap">
              <span className="text-white">M.</span>
              <span className="gradient-text"> PARVIN</span>
            </span>
          </a>

          {/* ── Desktop Nav ── */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-2xl px-3 py-2 backdrop-blur-sm">
            {navLinks.map(link => {
              const active = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 focus:outline-none touch-manipulation"
                >
                  {active && (
                    <motion.span
                      layoutId="navPill"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.16), rgba(var(--accent2-rgb), 0.12))',
                        border: '1px solid rgba(var(--accent-rgb), 0.35)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-200"
                    style={{ color: active ? 'var(--accent-soft)' : '#A0AAB8' }}
                  >
                    {active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: 'var(--accent-soft)' }}
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </span>
                </a>
              )
            })}
          </div>

          {/* ── Right side ── */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeSwitcher />

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Parvin_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 touch-manipulation"
              style={{
                background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                boxShadow: '0 0 20px rgba(var(--accent-rgb), 0.3)',
              }}
            >
              <Download size={15} aria-hidden="true" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              className="md:hidden min-w-[44px] min-h-[44px] w-11 h-11 rounded-xl border border-white/15 bg-white/[0.06] flex items-center justify-center text-[#A0AAB8] hover:text-white hover:border-white/25 active:scale-95 transition-all touch-manipulation"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{   rotate:  90,  opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ── Mobile Menu (position: absolute + opacity/transform only so closing never cancels scroll) ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{   opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="md:hidden absolute left-0 right-0 top-full border-t border-b border-white/[0.1] shadow-[0_16px_40px_rgba(0,0,0,0.75)] max-h-[calc(100dvh-72px)] overflow-y-auto z-50"
              style={{ background: 'var(--bg-menu)' }}
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1.5">
                {navLinks.map(link => {
                  const active = activeSection === link.href.slice(1)
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors touch-manipulation"
                      style={
                        active
                          ? {
                              color: 'var(--accent-soft)',
                              background: 'rgba(var(--accent-rgb), 0.12)',
                              border: '1px solid rgba(var(--accent-rgb), 0.28)',
                            }
                          : {
                              color: '#E2E8F0',
                              border: '1px solid transparent',
                            }
                      }
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: 'var(--accent-soft)' }}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  )
                })}
                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  download="Parvin_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 min-h-[44px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white touch-manipulation"
                  style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                >
                  <Download size={15} aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

export default Navbar
