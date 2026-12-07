import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Check } from 'lucide-react'

const themes = [
  { id: 'crimson', label: 'Crimson Red',    c1: '#FF4444', c2: '#FF8C00' },
  { id: 'cyber',   label: 'Cyber Blue',     c1: '#00D4FF', c2: '#7C5CFC' },
  { id: 'emerald', label: 'Emerald Matrix', c1: '#10B981', c2: '#06B6D4' },
  { id: 'violet',  label: 'Royal Violet',   c1: '#A855F7', c2: '#EC4899' },
]

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'crimson')
  const [open, setOpen]   = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const current = themes.find(t => t.id === theme) || themes[0]

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        aria-label="Switch theme"
        aria-expanded={open}
        title="Change Theme"
        className="flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-3 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-white transition-colors touch-manipulation"
      >
        <Palette size={15} style={{ color: current.c1 }} aria-hidden="true" />
        <span className="hidden lg:inline">Theme</span>
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: `linear-gradient(135deg, ${current.c1}, ${current.c2})` }}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2 w-48 rounded-2xl p-2 border border-white/[0.12] shadow-2xl z-50"
            style={{ background: 'var(--bg-menu)' }}
          >
            <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#A0AAB8]">
              Select Theme
            </p>
            <div className="space-y-1">
              {themes.map(t => {
                const active = t.id === theme
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => { setTheme(t.id); setOpen(false) }}
                    className={`w-full min-h-[40px] flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors touch-manipulation ${
                      active ? 'bg-white/10 text-white' : 'text-[#A0AAB8] hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20"
                        style={{ background: `linear-gradient(135deg, ${t.c1}, ${t.c2})` }}
                        aria-hidden="true"
                      />
                      {t.label}
                    </span>
                    {active && <Check size={13} style={{ color: t.c1 }} aria-hidden="true" />}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ThemeSwitcher
