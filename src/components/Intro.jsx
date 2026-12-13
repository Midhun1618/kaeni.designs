import { intro } from '../content.js'

export default function Intro() {
  return (
    <section className="ivory intro">
      <div className="wrap"><h2>{intro.heading}</h2><p>{intro.text}</p></div>
    </section>
  )
}
