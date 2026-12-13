import { nav, contact } from '../content.js'

export default function Footer() {
  return (
    <footer className="wine" id="contact">
      <div className="wrap">
        <img src="assets/logo.png" alt="KAENI swan monogram" />
        <div className="name">KAENI</div>
        <p>{contact}</p>
        <div className="links">
          {nav.slice(0, 3).map(([name, id]) => <a key={id} href={`#${id}`}>{name}</a>)}
          <a href="#top">Back to top</a>
        </div>
        <small>© 2026 KAENI</small>
      </div>
    </footer>
  )
}
