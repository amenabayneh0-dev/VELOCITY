const nav = [['Home', '#top'], ['Collection', '#collection'], ['Discover', '#experience'], ['Compare', '#compare']]
const social = [['Instagram', 'https://www.instagram.com/'], ['YouTube', 'https://www.youtube.com/'], ['X', 'https://x.com/']]
export default function Footer() {
  return (
    <footer id="about" className="footer">
      <div className="f-top">
        <div className="f-brand"><a href="#top" className="logo">VELOCITY<i /></a><p>VELOCITY is a digital showroom for the world’s most beautiful and powerful cars. Engineered to excite.</p></div>
        <div><h4>Explore</h4>{nav.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
        <div><h4>Follow</h4>{social.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noopener noreferrer">{l}</a>)}</div>
      </div>
      <div className="f-bot"><span>© {new Date().getFullYear()} VELOCITY. All rights reserved.</span><span>All marques belong to their respective owners.</span></div>
    </footer>
  )
}
