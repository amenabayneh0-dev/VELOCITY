import { useEffect, useState } from 'react'
const links = [['Home', '#top'], ['Collection', '#collection'], ['Discover', '#experience'], ['Compare', '#compare'], ['About', '#about']]
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}>VELOCITY<i /></a>
      <nav className="nav-links" aria-label="Primary">
        {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
  )
}
