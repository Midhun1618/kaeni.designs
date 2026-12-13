import Photo from './Photo.jsx'
import { editorial } from '../content.js'

export default function Editorial() {
  return (
    <section className="editorial" aria-label="Editorial">
      {editorial.map((photo) => <Photo key={photo.label} {...photo} />)}
    </section>
  )
}
