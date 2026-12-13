import { useEffect, useRef } from 'react'
import { story } from '../content.js'

export default function Mandala() {
  const section = useRef(null)
  const art = useRef(null)

  // gentle parallax, desktop only, off when reduced motion is requested
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = () => {
      const r = section.current.getBoundingClientRect()
      if (window.innerWidth <= 760) { art.current.style.transform = ''; return }
      if (r.bottom < 0 || r.top > window.innerHeight) return
      const y = (r.top + r.height / 2 - window.innerHeight / 2) * -0.05
      art.current.style.transform = `translateY(${y.toFixed(1)}px)`
    }
    move()
    window.addEventListener('scroll', move, { passive: true })
    window.addEventListener('resize', move)
    return () => {
      window.removeEventListener('scroll', move)
      window.removeEventListener('resize', move)
    }
  }, [])

  return (
    <section className="mandala" ref={section}>
      <div className="art" ref={art} aria-hidden="true" />
      <div className="wrap">
        <div className="copy">
          <h2>{story.heading}</h2>
          <p>{story.text}</p>
          <a href="#gallery">See the gallery</a>
        </div>
      </div>
    </section>
  )
}
