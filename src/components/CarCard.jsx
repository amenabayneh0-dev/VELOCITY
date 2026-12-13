import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
export default function CarCard({ car, index, onOpen }) {
  return (
    <Reveal as="article" className="card" delay={(index % 3) * 100}>
      <div className="card-img"><Photo src={`/images/cars/${car.id}.jpg`} alt={`${car.maker} ${car.name}`} label={car.maker} /><span className="card-no">0{index + 1}</span></div>
      <div className="card-body">
        <p className="maker">{car.maker}</p>
        <h3>{car.name}</h3>
        <dl className="mini">
          <div><dt>Power</dt><dd>{car.hp.toLocaleString()} <small>HP</small></dd></div>
          <div><dt>Top speed</dt><dd>{car.kmh} <small>KM/H</small></dd></div>
        </dl>
        <button className="link-btn" onClick={() => onOpen(car)}>View Details <b>→</b></button>
      </div>
    </Reveal>
  )
}
