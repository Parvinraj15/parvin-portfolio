const AnimatedBackground = () => {
  return (
    <div className="animated-bg" aria-hidden="true">
      {/* Floating code elements */}
      <div className="absolute top-[15%] left-[8%] text-accent/[0.04] text-6xl font-mono font-bold select-none animate-pulse" style={{animationDuration:'8s'}}>{'{ }'}</div>
      <div className="absolute top-[45%] right-[5%] text-accent-purple/[0.04] text-5xl font-mono font-bold select-none animate-pulse" style={{animationDuration:'10s'}}>{'</>'}</div>
      <div className="absolute bottom-[20%] left-[15%] text-accent/[0.03] text-4xl font-mono font-bold select-none animate-pulse" style={{animationDuration:'12s'}}>{'()'}</div>
      <div className="absolute top-[70%] right-[20%] text-accent-purple/[0.03] text-5xl font-mono font-bold select-none animate-pulse" style={{animationDuration:'9s'}}>{'[ ]'}</div>
      <div className="absolute top-[25%] right-[35%] text-accent/[0.03] text-3xl font-mono font-bold select-none animate-pulse" style={{animationDuration:'11s'}}>{'&&'}</div>
    </div>
  )
}

export default AnimatedBackground
