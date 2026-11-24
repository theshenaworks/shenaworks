'use client'
import Link from 'next/link'
/* eslint-disable @next/next/no-img-element */
// Converted from docs/reference/index.html & contact.html via .parity/generated/index/actions.tsx
import { usePathname } from 'next/navigation'
import type { SiteChromeLiveProps } from './SiteFooter'

function buildActionBarWhatsAppMessage(pathname: string | null): string {
  if (!pathname || pathname === '/') {
    return 'Hello Shena Works, I found you on your website and would like to talk about a project.'
  }
  if (pathname.startsWith('/equipment')) {
    return "Hello Shena Works, I'd like to hire equipment. Is it available?"
  }
  if (pathname.startsWith('/contact')) {
    return "Hello Shena Works, I'd like to request a quote."
  }
  if (pathname.startsWith('/locations/meru')) {
    return "Hello Shena Works, I'm in Meru and would like to talk about a project."
  }
  if (pathname.startsWith('/locations/nairobi')) {
    return "Hello Shena Works, I'm in Nairobi and would like to talk about a project."
  }
  return 'Hello Shena Works, I found you on your website and would like to talk about a project.'
}

export function MobileActionBar({
  variant,
  live,
}: {
  variant?: 'default' | 'contact'
  live?: SiteChromeLiveProps
}) {
  const pathname = usePathname()
  const isParity = Boolean(pathname?.startsWith('/parity/'))
  const cfg = isParity ? undefined : live
  const resolvedVariant =
    variant ?? (pathname === '/contact' || pathname === '/parity/contact' ? 'contact' : 'default')

  const phoneE164 = (cfg?.phoneE164 || '+254718971896').replace(/[\s-]/g, '')
  const whatsappNumber = cfg?.whatsappNumber || '254718971896'
  const email = cfg?.email || 'shenaworksltd@gmail.com'
  const waHref = isParity
    ? 'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.'
    : `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildActionBarWhatsAppMessage(pathname))}`

  return (
    <nav className="actions" aria-label="Quick actions">
      <a href={`tel:${phoneE164}`}>
        <svg className="ic" viewBox="0 0 24 25" aria-hidden="true">
          <use href="#telephone"></use>
        </svg>
        Call
      </a>
      {" "}
      <a href={waHref} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.100-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .5l-.3.400-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.100 1 2 1.300 2.300 1.400.3.100.5.100.6-.1l.9-1.100c.2-.2.400-.2.600-.1l1.900.9c.3.100.5.200.5.300.1.200.1.700-.1 1.200Z"></path>
        </svg>
        WhatsApp
      </a>
      {" "}
      {resolvedVariant === 'contact' ? (
        <a href={`mailto:${email}`}>
          Email
        </a>
      ) : (
        <Link className="pri" href="/contact?type=project">
          Request a quote
        </Link>
      )}
    </nav>
  )
}
