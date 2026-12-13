import { useState } from 'react'
import { cars } from '../data/cars.js'
import Reveal from './Reveal.jsx'
const metrics = {
  hp: { label: 'Horsepower', unit: 'HP', get: (c) => c.hp, best: 'max' },
  kmh: { label: 'Top speed', unit: 'KM/H', get: (c) => c.kmh, best: 'max' },
  zero100: { label: '0–100 km/h', unit: 'S', get: (c) => c.zero100, best: 'min' },
}
const top = (k) => { const m = metrics[k]; const s = [...cars].sort((a, b) => m.best === 'max' ? m.get(b) - m.get(a) : m.get(a) - m.get(b)); return s[0] }
export default function Performance() {
  const [key, setKey] = useState('hp')
  const m = metrics[key]
  const vals = cars.map(m.get)
  const ref = m.best === 'max' ? Math.max(...vals) : Math.min(...vals)
  const rows = [...cars].sort((a, b) => m.best === 'max' ? m.get(b) - m.get(a) : m.get(a) - m.get(b))
  return (
    <section id="compare" className="section perf">
      <Reveal className="head"><p className="eyebrow">Performance</p><h2>Numbers that<br />don’t blink.</h2></Reveal>
      <div className="big">
        {['hp', 'kmh', 'zero100'].map((k, i) => (
          <Reveal key={k} className="big-n" delay={i * 120}>
            <span>{metrics[k].get(top(k)).toLocaleString()}<small>{metrics[k].unit}</small></span>
            <p>{metrics[k].label} <em>{top(k).maker} {top(k).name}</em></p>
          </Reveal>
        ))}
        <Reveal className="big-n" delay={360}><span>6<small>CARS</small></span><p>Engineering <em>Compare them below</em></p></Reveal>
      </div>
      <Reveal className="compare">
        <div className="tabs" role="tablist">
          {Object.entries(metrics).map(([k, v]) => <button key={k} role="tab" aria-selected={k === key} className={k === key ? 'on' : ''} onClick={() => setKey(k)}>{v.label}</button>)}
        </div>
        <ol className="bars">
          {rows.map((c) => {
            const v = m.get(c); const w = m.best === 'max' ? v / ref : ref / v
            return <li key={c.id}><span className="b-name">{c.maker} <b>{c.name}</b></span><span className="b-track"><i style={{ width: `${(w * 100).toFixed(1)}%` }} /></span><span className="b-val">{v.toLocaleString()} {m.unit}</span></li>
          })}
        </ol>
        <p className="fine">{m.best === 'min' ? 'Shorter bar of time = slower; longer bar = quicker.' : 'Bars are scaled to the highest value.'}</p>
      </Reveal>
    </section>
  )
}
