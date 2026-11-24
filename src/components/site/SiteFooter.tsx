'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
/* eslint-disable @next/next/no-img-element */
// Converted from docs/reference/index.html via .parity/generated/index/footer.tsx

export interface SiteChromeLiveProps {
  phoneDisplay?: string
  phoneE164?: string
  whatsappNumber?: string
  email?: string
  hasNairobi?: boolean
  hasInsights?: boolean
  hasCredentials?: boolean
  linkedinUrl?: string | null
  facebookUrl?: string | null
}

export function SiteFooter({ live }: { live?: SiteChromeLiveProps }) {
  const pathname = usePathname()
  const isParity = Boolean(pathname?.startsWith('/parity/'))
  const cfg = isParity ? undefined : live

  const phoneDisplay = cfg?.phoneDisplay || '+254 718 971 896'
  const phoneE164 = (cfg?.phoneE164 || '+254718971896').replace(/[\s-]/g, '')
  const whatsappNumber = cfg?.whatsappNumber || '254718971896'
  const email = cfg?.email || 'shenaworksltd@gmail.com'
  const showNairobi = cfg ? Boolean(cfg.hasNairobi) : true
  const showInsights = cfg ? Boolean(cfg.hasInsights) : true
  const showAllSocial = !cfg
  const hasSocial = showAllSocial || Boolean(cfg?.facebookUrl) || Boolean(cfg?.linkedinUrl)

  return (
    <footer>
      <div className="f-top">
        <div className="f-left">
          <Link className="logo" href="/" aria-label="Shena Works home">
            <svg viewBox="0 0 1803 269" aria-hidden="true" focusable="false">
              <use href="#shena-logo"></use>
            </svg>
          </Link>
          {" "}
          <p className="sm">
            Connecting communities. Building the future.
          </p>
          {" "}
          {hasSocial ? (
            <nav className="social" aria-label="Social">
              <ul>
                {showAllSocial || cfg?.facebookUrl ? (
                  <li>
                    <a href={cfg?.facebookUrl || '#'} aria-label="Shena Works on Facebook" rel="noopener" target={cfg?.facebookUrl ? '_blank' : undefined}>
                      <svg className="ic" viewBox="0 0 40 40" aria-hidden="true">
                        <use href="#facebook"></use>
                      </svg>
                    </a>
                  </li>
                ) : null}
                {showAllSocial ? (
                  <li>
                    <a href="#" aria-label="Shena Works on Instagram" rel="noopener">
                      <svg className="ic" viewBox="0 0 40 40" aria-hidden="true">
                        <use href="#instagram"></use>
                      </svg>
                    </a>
                  </li>
                ) : null}
                {showAllSocial || cfg?.linkedinUrl ? (
                  <li>
                    <a href={cfg?.linkedinUrl || '#'} aria-label="Shena Works on LinkedIn" rel="noopener" target={cfg?.linkedinUrl ? '_blank' : undefined}>
                      <svg className="ic" viewBox="0 0 40 40" aria-hidden="true">
                        <use href="#linkedin"></use>
                      </svg>
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
          ) : null}
          {" "}
          <nav aria-label="Footer">
            <ul className="f-nav">
              <li>
                <Link href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/equipment">
                  Equipment
                </Link>
              </li>
              <li>
                <Link href="/about">
                  About
                </Link>
              </li>
              {showInsights ? (
                <li>
                  <Link href="/insights">
                    Insights
                  </Link>
                </li>
              ) : null}
              <li>
                <Link href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        {" "}
        <div className="f-right">
          <Link className="f-cta" href="/contact?type=project">
            {"Request a quote "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 12h16m-6-6 6 6-6 6"></path>
            </svg>
          </Link>
          {" "}
          <nav aria-label="Contact">
            <ul className="f-small">
              <li>
                <a href={`tel:${phoneE164}`}>
                  {phoneDisplay}
                </a>
              </li>
              {" "}
              <li>
                <a href={`https://wa.me/${whatsappNumber}?text=Hello%20Shena%20Works%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.`} target="_blank" rel="noopener">
                  WhatsApp us
                </a>
              </li>
              {" "}
              <li>
                <a href={`mailto:${email}`}>
                  Email us
                </a>
              </li>
              {" "}
              <li>
                <Link href="/locations/meru">
                  Meru office
                </Link>
              </li>
              {" "}
              {showNairobi ? (
                <li>
                  <Link href="/locations/nairobi">
                    Nairobi office
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </div>
      {" "}
      <div className="f-bot">
        <nav aria-label="Legal">
          <ul>
            <li>
              <Link href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/cookies">
                Cookies
              </Link>
            </li>
            <li>
              <a href="/cookies" data-cookie-settings="">
                Cookie settings
              </a>
            </li>
            <li>
              <a href="/sitemap.xml">
                Sitemap
              </a>
            </li>
          </ul>
        </nav>
        {" "}
        <p>
          © 2026 Shena Works Limited. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
