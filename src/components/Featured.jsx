import { useEffect, useRef, useState } from 'react'
import { cars } from '../data/cars.js'
import CarCard from './CarCard.jsx'
import Reveal from './Reveal.jsx'
import Photo from './Photo.jsx'
export default function Featured() {
  const [car, setCar] = useState(null)
  const dlg = useRef(null)
  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (car && !d.open) d.showModal()
    if (!car && d.open) d.close()
  }, [car])
  return (
    <section id="collection" className="section">
      <Reveal className="head"><p className="eyebrow">The Collection</p><h2>Six icons.<br />One obsession.</h2></Reveal>
      <div className="grid">{cars.map((c, i) => <CarCard key={c.id} car={c} index={i} onOpen={setCar} />)}</div>
      <dialog ref={dlg} className="modal" onClose={() => setCar(null)} onClick={(e) => e.target === dlg.current && setCar(null)}>
        {car && (
          <div className="modal-in">
            <div className="modal-img"><Photo src={`/images/cars/${car.id}.jpg`} alt={`${car.maker} ${car.name}`} label={car.maker} /></div>
            <div className="modal-txt">
              <button className="x" aria-label="Close" onClick={() => setCar(null)}>✕</button>
              <p className="maker">{car.maker}</p><h3>{car.name}</h3>
              <p className="note">{car.note}</p>
              <dl className="specs">
                <div><dt>Engine</dt><dd>{car.engine}</dd></div>
                <div><dt>Power</dt><dd>{car.hp.toLocaleString()} HP</dd></div>
                <div><dt>Top speed</dt><dd>{car.kmh} km/h</dd></div>
                <div><dt>0–100 km/h</dt><dd>{car.zero100} s</dd></div>
              </dl>
              <p className="fine">Manufacturer-claimed figures; they can vary by market and specification.</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
