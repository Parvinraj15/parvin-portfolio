import { motion } from 'framer-motion'

const nodes = [
  { cx: 55,  cy: 70,  r: 4 },
  { cx: 295, cy: 65,  r: 4 },
  { cx: 35,  cy: 185, r: 3.5 },
  { cx: 315, cy: 195, r: 3.5 },
  { cx: 70,  cy: 295, r: 4 },
  { cx: 285, cy: 290, r: 4 },
  { cx: 175, cy: 25,  r: 3 },
  { cx: 175, cy: 325, r: 3 },
]

const AiProfileBackdrop = () => {
  return (
    <div
      className="absolute inset-0 -m-16 sm:-m-20 pointer-events-none flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 350 350"
        className="w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] opacity-80"
        fill="none"
      >
        <defs>
          <radialGradient id="aiAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: 'var(--accent-1)', stopOpacity: 0.25 }} />
            <stop offset="55%" style={{ stopColor: 'var(--accent-2)', stopOpacity: 0.1 }} />
            <stop offset="100%" style={{ stopColor: 'var(--accent-1)', stopOpacity: 0 }} />
          </radialGradient>

          <linearGradient id="aiCircuit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'var(--accent-1)', stopOpacity: 0.55 }} />
            <stop offset="100%" style={{ stopColor: 'var(--accent-2)', stopOpacity: 0.55 }} />
          </linearGradient>

          <pattern id="aiGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="white"
              strokeOpacity="0.045"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        {/* Subtle cyber grid masked to circle */}
        <circle cx="175" cy="175" r="158" fill="url(#aiGrid)" />

        {/* Central AI aura */}
        <circle cx="175" cy="175" r="155" fill="url(#aiAura)" />

        {/* Outer dashed HUD ring */}
        <motion.circle
          cx="175"
          cy="175"
          r="152"
          stroke="url(#aiCircuit)"
          strokeWidth="1"
          strokeDasharray="6 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '175px 175px' }}
        />

        {/* Inner counter-rotating tech ring */}
        <motion.circle
          cx="175"
          cy="175"
          r="128"
          stroke="url(#aiCircuit)"
          strokeWidth="1.2"
          strokeDasharray="24 12 4 12"
          strokeOpacity="0.6"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '175px 175px' }}
        />

        {/* Neural network / circuit lines */}
        <g stroke="url(#aiCircuit)" strokeWidth="1" strokeOpacity="0.45">
          <path d="M55 70 L110 110 L175 110" />
          <path d="M295 65 L240 110 L175 110" />
          <path d="M35 185 L95 185 L125 175" />
          <path d="M315 195 L255 195 L225 175" />
          <path d="M70 295 L120 245 L175 245" />
          <path d="M285 290 L230 245 L175 245" />
          <path d="M175 25 L175 80" />
          <path d="M175 325 L175 270" />
        </g>

        {/* Glowing AI nodes */}
        {nodes.map((n, i) => (
          <motion.g key={i}>
            <motion.circle
              cx={n.cx}
              cy={n.cy}
              r={n.r * 2.2}
              style={{ fill: i % 2 === 0 ? 'var(--accent-1)' : 'var(--accent-2)' }}
              animate={{ opacity: [0.12, 0.35, 0.12], scale: [0.9, 1.25, 0.9] }}
              transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              style={{ fill: i % 2 === 0 ? 'var(--accent-1)' : 'var(--accent-2)' }}
            />
          </motion.g>
        ))}
      </svg>
    </div>
  )
}

export default AiProfileBackdrop
