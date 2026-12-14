export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="mesh-orb orb-1" />
      <div className="mesh-orb orb-2" />
      <div className="mesh-orb orb-3" />
      <div className="absolute inset-0 grid-pattern" />
      <div className="noise-overlay absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 56% at 50% -8%, transparent 0%, var(--bg) 72%)',
        }}
      />
    </div>
  )
}
