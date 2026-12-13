import { useState } from 'react'
// Shows the photo; if the file is missing, shows a designed fallback instead of a broken image.
export default function Photo({ src, alt, label, eager = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="photo-fallback" role="img" aria-label={alt}><span>{label}</span></div>
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
}
