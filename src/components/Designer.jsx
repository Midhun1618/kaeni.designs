import Photo from './Photo.jsx'
import { designer } from '../content.js'

export default function Designer() {
  return (
    <section className="wine designer" id="designer">
      <div className="wrap">
        <Photo {...designer.photo} />
        <div className="copy"><h2>{designer.heading}</h2><p>{designer.text}</p></div>
      </div>
    </section>
  )
}
