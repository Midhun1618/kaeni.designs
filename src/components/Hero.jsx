import Photo from './Photo.jsx'
import { nav, hero } from '../content.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Photo {...hero.photo} />
      <nav aria-label="Main">
        <div className="wrap" style={{ maxWidth: 'none' }}>
          <a href="#top" aria-label="KAENI home"><img src="assets/logo.png" alt="" /></a>
          <div>{nav.map(([name, id]) => <a key={id} href={`#${id}`}>{name}</a>)}</div>
        </div>
      </nav>
      <div className="title">
        <div className="wrap"><h1>KAENI</h1><p>{hero.tagline}</p></div>
      </div>
    </section>
  )
}
