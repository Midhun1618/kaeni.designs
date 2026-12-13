import Photo from './Photo.jsx'
import { gallery } from '../content.js'

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <h2>Gallery</h2>
        <div className="grid">
          {gallery.map(({ slot, ...photo }) => <Photo key={slot} className={slot} {...photo} />)}
        </div>
      </div>
    </section>
  )
}
