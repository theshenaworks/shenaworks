import Image from 'next/image'

export interface SiteImageProps {
  src: string
  alt: string
  priority?: boolean
  sizes?: string
}

/**
 * Parity-safe wrapper around next/image for `.ph` image frames:
 * - Uses full Next.js Image optimization (AVIF/WebP + responsive srcset) on live routes.
 * - Keeps `/parity/img/*` unoptimized so fixture pixel diffs remain byte-identical to reference JPEGs.
 * - Preserves inherited `color` (overriding Next.js's inline `color: transparent`) so computed styles match 100%.
 */
export function SiteImage({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1200px',
}: SiteImageProps) {
  const isParityFixture = src.startsWith('/parity/img/')
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      decoding={isParityFixture ? 'sync' : 'async'}
      unoptimized={isParityFixture}
      style={{ color: 'inherit', objectFit: 'cover' }}
    />
  )
}
