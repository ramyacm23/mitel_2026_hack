export function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art-grid" />
      <div className="hero-art-halo hero-art-halo-one" />
      <div className="hero-art-halo hero-art-halo-two" />
      <div className="hero-core">
        <span className="core-cross">+</span>
        <span className="core-center"><i /><i /><i /></span>
        <span className="core-orbit orbit-a"><b /></span>
        <span className="core-orbit orbit-b"><b /></span>
      </div>
      <svg className="hero-circuit circuit-top" viewBox="0 0 540 90" fill="none">
        <path d="M0 48h92l18-19 18 42 17-30 18 7h80l16-16 15 35 17-48 20 29h229" />
        <path className="circuit-dim" d="M0 68h66l16 11h87l18-11h62m291-41h-91l-14 12h-72" />
      </svg>
      <svg className="hero-circuit circuit-bottom" viewBox="0 0 540 90" fill="none">
        <path d="M0 44h96l17-18 17 38 18-24 19 4h78l15-12 16 30 19-42 18 24h227" />
        <path className="circuit-dim" d="M0 64h78l13 10h77l18-10h68m286-39h-86l-15 12h-64" />
      </svg>
      <div className="art-tag art-tag-left"><span className="status-dot" /> BIO SIGNAL / 01</div>
      <div className="art-tag art-tag-right">DEVICE LINK <span>●●●</span></div>
      <div className="art-telemetry"><span>LIVE SYSTEMS</span><div><i /><i /><i /><i /><i /><i /><i /><i /></div><small>HEALTH × TECHNOLOGY</small></div>
    </div>
  );
}
