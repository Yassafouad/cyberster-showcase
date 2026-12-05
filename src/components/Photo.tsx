import { PHOTOS, photoSrc, photoSrcSet } from '../data/photos'

interface PhotoProps {
  id: string
  sizes?: string
  className?: string
  priority?: boolean
  position?: string
}

/** Responsive, lazily loaded photograph from /public/photos. */
export function Photo({ id, sizes = '100vw', className = '', priority = false, position }: PhotoProps) {
  const photo = PHOTOS[id]
  return (
    <img
      className={`photo ${className}`}
      src={photoSrc(photo.id)}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      alt={photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  )
}
