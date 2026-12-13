import Photo from './Photo.jsx'
import { collections } from '../content.js'

export default function Collections() {
  return (
    <section className="collections" id="collections">
      <div className="wrap">
        <div className="head"><h2>Collections</h2><a href="#contact">Enquire about a piece</a></div>
        <div className="trio">
          {collections.map((c) => (
            <article key={c.name}>
              <Photo {...c.photo} />
              <h3>{c.name}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
