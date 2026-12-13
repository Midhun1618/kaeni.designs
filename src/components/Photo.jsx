export default function Photo({ src, alt, label, className = '' }) {
  return (
    <figure className={`ph ${className}`}>
      {src ? <img src={src} alt={alt} /> : <span>{label}</span>}
    </figure>
  )
}
