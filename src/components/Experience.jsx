import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
const pillars = [
  ['01', 'Design', 'Every line is argued over. Surfaces are sculpted by airflow first and beauty second — and somehow they end up the same thing.'],
  ['02', 'Engineering', 'Carbon monocoques, hybrid power, active aerodynamics. Technology developed on the track and refined for the road.'],
  ['03', 'Performance', 'Speed is only the headline. The real work is control: braking, balance and the way a car talks through your hands.'],
]
export default function Experience() {
  return (
    <section id="experience" className="exp">
      <div className="exp-bg"><Photo src="/images/experience.jpg" alt="Supercar detail" label="" /></div>
      <div className="exp-in">
        <Reveal className="head"><p className="eyebrow">The Experience</p><h2>Built for the<br />ones who feel it.</h2></Reveal>
        <div className="pillars">
          {pillars.map(([n, t, d], i) => <Reveal key={n} className="pillar" delay={i * 140}><span>{n}</span><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </div>
    </section>
  )
}
