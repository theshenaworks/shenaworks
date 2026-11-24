'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SiteChromeLiveProps } from './SiteFooter'
/* eslint-disable @next/next/no-img-element */
// Converted from docs/reference/index.html via .parity/generated/index/drawer.tsx
export function MobileDrawer({ live }: { live?: SiteChromeLiveProps }) {
  const pathname = usePathname()
  const isParity = Boolean(pathname?.startsWith('/parity/'))
  const cfg = isParity ? undefined : live

  const phoneDisplay = cfg?.phoneDisplay || '+254 718 971 896'
  const phoneE164 = (cfg?.phoneE164 || '+254718971896').replace(/[\s-]/g, '')
  const whatsappNumber = cfg?.whatsappNumber || '254718971896'
  const email = cfg?.email || 'shenaworksltd@gmail.com'
  const showInsights = cfg ? Boolean(cfg.hasInsights) : true
  const showCredentials = Boolean(cfg?.hasCredentials)

  return (
    <div className="drawer" id="dr">
      <details>
        <summary>
          Services
          <svg className="ic" viewBox="0 0 14 8" aria-hidden="true">
            <use href="#dropdown"></use>
          </svg>
        </summary>
        <ul>
          <li>
            <Link prefetch={false} href="/services">
              All services
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/services/road-construction-and-earthworks">
              Road construction and earthworks
            </Link>
          </li>
          <li className="in">
            <Link prefetch={false} href="/services/road-construction-and-earthworks/cabro-paving">
              Cabro paving
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/services/general-construction">
              General construction
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/services/interior-design">
              Interior design
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/services/project-management">
              Project management
            </Link>
          </li>
        </ul>
      </details>
      {" "}
      <Link prefetch={false} className="row" href="/projects">
        Projects
      </Link>
      {" "}
      <details>
        <summary>
          Equipment
          <svg className="ic" viewBox="0 0 14 8" aria-hidden="true">
            <use href="#dropdown"></use>
          </svg>
        </summary>
        <ul>
          <li>
            <Link prefetch={false} href="/equipment/excavators">
              Excavators
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/equipment/graders">
              Motor graders
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/equipment/rollers">
              Rollers and compactors
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/equipment/bulldozers">
              Bulldozers
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/equipment">
              All equipment
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/equipment#how-hire-works">
              How hire works
            </Link>
          </li>
        </ul>
      </details>
      {" "}
      <details>
        <summary>
          About
          <svg className="ic" viewBox="0 0 14 8" aria-hidden="true">
            <use href="#dropdown"></use>
          </svg>
        </summary>
        <ul>
          <li>
            <Link prefetch={false} href="/about">
              Company
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/about/leadership">
              Leadership
            </Link>
          </li>
          {showCredentials ? (
            <li>
              <Link prefetch={false} href="/about/credentials-and-safety">
                Credentials and safety
              </Link>
            </li>
          ) : null}
        </ul>
      </details>
      {" "}
      {showInsights ? (
      <details>
        <summary>
          Insights
          <svg className="ic" viewBox="0 0 14 8" aria-hidden="true">
            <use href="#dropdown"></use>
          </svg>
        </summary>
        <ul>
          <li>
            <Link prefetch={false} href="/insights?category=roads-and-paving">
              Roads and paving
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/insights?category=equipment">
              Equipment
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/insights?category=building">
              Building
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/insights?category=planning-and-costs">
              Planning and costs
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/insights">
              All articles
            </Link>
          </li>
        </ul>
      </details>
      ) : null}
      {" "}
      <Link prefetch={false} className="row" href="/contact">
        Contact
      </Link>
      {" "}
      <Link prefetch={false} className="btn pri" href="/contact?type=project">
        Request a quote
      </Link>
      {" "}
      <p>
        <a href={`tel:${phoneE164}`}>
          {`Call ${phoneDisplay}`}
        </a>
      </p>
      {" "}
      <p>
        <a href={`https://wa.me/${whatsappNumber}?text=Hello%20Shena%20Works%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20talk%20about%20a%20project.`} target="_blank" rel="noopener">
          WhatsApp us
        </a>
      </p>
      {" "}
      <p>
        <a href={`mailto:${email}`}>
          {email}
        </a>
      </p>
    </div>
  )
}
