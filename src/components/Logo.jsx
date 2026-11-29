// Inline SVG logo component — crisp at any size, no image import needed
const Logo = ({ size = 40, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width={size}
    height={size}
    className={className}
    aria-label="M. Parvin logo"
  >
    <defs>
      <linearGradient id="logoMain" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   style={{ stopColor: 'var(--accent-1)' }}/>
        <stop offset="100%" style={{ stopColor: 'var(--accent-2)' }}/>
      </linearGradient>
      <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stopColor="#120E18"/>
        <stop offset="100%" stopColor="#080B12"/>
      </linearGradient>
      <linearGradient id="logoBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   style={{ stopColor: 'var(--accent-1)', stopOpacity: 0.75 }}/>
        <stop offset="100%" style={{ stopColor: 'var(--accent-2)', stopOpacity: 0.75 }}/>
      </linearGradient>
      <filter id="logoGlow">
        <feGaussianBlur stdDeviation="5" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    {/* Background */}
    <rect width="200" height="200" rx="40" ry="40" fill="url(#logoBg)"/>

    {/* Border */}
    <rect x="3" y="3" width="194" height="194" rx="37" ry="37"
          fill="none" stroke="url(#logoBorder)" strokeWidth="2.5"/>

    {/* Subtle glow top */}
    <ellipse cx="100" cy="38" rx="75" ry="26" fill="#00D4FF" fillOpacity="0.05"/>

    {/* Code brackets */}
    <text x="20" y="120" fontFamily="'Courier New', monospace" fontWeight="700"
          fontSize="50" fill="#00D4FF" fillOpacity="0.3" filter="url(#logoGlow)">{'<'}</text>
    <text x="145" y="120" fontFamily="'Courier New', monospace" fontWeight="700"
          fontSize="50" fill="#7C5CFC" fillOpacity="0.3" filter="url(#logoGlow)">{'>'}</text>

    {/* MP letters */}
    <text x="100" y="116"
          fontFamily="'Arial Black', 'Impact', sans-serif"
          fontWeight="900"
          fontSize="64"
          textAnchor="middle"
          fill="url(#logoMain)"
          filter="url(#logoGlow)"
          letterSpacing="-2">MP</text>

    {/* Underline */}
    <rect x="54" y="126" width="92" height="3" rx="1.5" fill="url(#logoMain)" opacity="0.9"/>

    {/* Centre dot */}
    <circle cx="100" cy="143" r="3" fill="#00D4FF" fillOpacity="0.8" filter="url(#logoGlow)"/>

    {/* Tagline */}
    <text x="100" y="165" fontFamily="Arial, sans-serif" fontWeight="400"
          fontSize="10" textAnchor="middle" fill="#A0AAB8" letterSpacing="2.5">DEVELOPER</text>
  </svg>
)

export default Logo
