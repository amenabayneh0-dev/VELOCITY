import Photo from './Photo.jsx'
export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg"><Photo src="/images/hero.jpg" alt="Supercar at night" label="" eager /></div>
      <div className="hero-glow" />
      <div className="hero-inner">
        <p className="eyebrow hero-a" style={{ '--d': '100ms' }}>The Digital Showroom</p>
        <h1 className="hero-a" style={{ '--d': '250ms' }}>ENGINEERED<br /><em>TO EXCITE.</em></h1>
        <p className="lede hero-a" style={{ '--d': '450ms' }}>Six machines at the edge of what is possible. Carbon, combustion and electricity, shaped into something you feel before you understand it.</p>
        <div className="actions hero-a" style={{ '--d': '600ms' }}>
          <a className="btn solid" href="#collection">Explore Collection</a>
          <a className="btn ghost" href="#experience">Discover More</a>
        </div>
      </div>
      <a className="scroll-cue" href="#collection" aria-label="Scroll to collection"><span>Scroll</span><i /></a>
    </section>
  )
}
