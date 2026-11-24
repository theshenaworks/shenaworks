'use client'
import Link from 'next/link'
/* eslint-disable @next/next/no-img-element */
// Converted from docs/reference/index.html via .parity/generated/index/header.tsx
import { usePathname } from 'next/navigation'
import type { SiteChromeLiveProps } from './SiteFooter'

export type NavSection =
  | 'services'
  | 'projects'
  | 'equipment'
  | 'about'
  | 'insights'
  | 'contact'
  | null

function resolveNavSection(pathname: string | null): NavSection {
  if (!pathname) return null
  if (pathname.startsWith('/services') || pathname === '/parity/services' || pathname === '/parity/service') {
    return 'services'
  }
  if (pathname.startsWith('/projects') || pathname === '/parity/projects' || pathname === '/parity/project') {
    return 'projects'
  }
  if (
    pathname.startsWith('/equipment') ||
    pathname === '/parity/equipment' ||
    pathname === '/parity/excavators' ||
    pathname === '/parity/machine'
  ) {
    return 'equipment'
  }
  if (
    pathname.startsWith('/about') ||
    pathname === '/parity/about' ||
    pathname === '/parity/leadership' ||
    pathname === '/parity/credentials'
  ) {
    return 'about'
  }
  if (pathname.startsWith('/insights') || pathname === '/parity/insights' || pathname === '/parity/article') {
    return 'insights'
  }
  if (pathname === '/contact' || pathname === '/parity/contact') {
    return 'contact'
  }
  return null
}

export function SiteHeader({
  current,
  live,
}: {
  current?: NavSection
  live?: SiteChromeLiveProps
}) {
  const pathname = usePathname()
  const isParity = Boolean(pathname?.startsWith('/parity/'))
  const cfg = isParity ? undefined : live
  const active = current !== undefined ? current : resolveNavSection(pathname)

  const phoneDisplay = cfg?.phoneDisplay || '+254 718 971 896'
  const phoneE164 = (cfg?.phoneE164 || '+254718971896').replace(/[\s-]/g, '')
  const showInsights = cfg ? Boolean(cfg.hasInsights) : true
  const showCredentials = Boolean(cfg?.hasCredentials)

  return (
    <header id="hd" data-header="transparent">
      <div className="wrap">
        <nav className="top" aria-label="Secondary">
          <Link href="/locations/meru">
            Meru, Kenya
          </Link>
          {cfg?.hasNairobi ? (
            <Link href="/locations/nairobi">
              Nairobi
            </Link>
          ) : null}
          <a href={`tel:${phoneE164}`}>
            {`Call ${phoneDisplay}`}
          </a>
        </nav>
        {" "}
        <div className="bar">
          <Link className="logo" href="/" aria-label="Shena Works home">
            <svg viewBox="0 0 1803 269" aria-hidden="true" focusable="false">
              <use href="#shena-logo"></use>
            </svg>
          </Link>
          {" "}
          <nav className="nav" aria-label="Primary">
            <div className="has">
              <Link
                className="l"
                href="/services"
                aria-current={active === 'services' ? 'page' : undefined}
                aria-haspopup="true"
                aria-expanded="false"
                aria-controls="p-sv"
              >
                Services
              </Link>
              <div className="pan" id="p-sv">
                <div className="pa">
                  <div className="pt">
                    Services
                  </div>
                  <p>
                    One contractor for the road in, the ground it sits on and the building at the end of it.
                  </p>
                  <Link className="btn sec" href="/services">
                    All services
                  </Link>
                </div>
                <div className="pl">
                  <div>
                    <span className="over">
                      Roads and earthworks
                    </span>
                    <ul>
                      <li>
                        <Link href="/services/road-construction-and-earthworks">
                          Road construction and earthworks
                        </Link>
                      </li>
                      <li>
                        <Link href="/services/road-construction-and-earthworks/cabro-paving">
                          Cabro paving
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <span className="over">
                      Buildings and interiors
                    </span>
                    <ul>
                      <li>
                        <Link href="/services/general-construction">
                          General construction
                        </Link>
                      </li>
                      <li>
                        <Link href="/services/interior-design">
                          Interior design
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <span className="over">
                      Planning and delivery
                    </span>
                    <ul>
                      <li>
                        <Link href="/services/project-management">
                          Project management
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <Link className="l" href="/projects" aria-current={active === 'projects' ? 'page' : undefined}>
              Projects
            </Link>
            {" "}
            <div className="has">
              <Link
                className="l"
                href="/equipment"
                aria-current={active === 'equipment' ? 'page' : undefined}
                aria-haspopup="true"
                aria-expanded="false"
                aria-controls="p-eq"
              >
                Equipment
              </Link>
              <div className="pan" id="p-eq">
                <div className="pa">
                  <div className="pt">
                    Equipment
                  </div>
                  <p>
                    Hire an excavator, grader, roller or bulldozer for your site. We quote for the machine, operator and transport, and confirm dates before we move.
                  </p>
                  <Link className="btn sec" href="/equipment">
                    See the fleet
                  </Link>
                </div>
                <div className="pl">
                  <ul className="pg">
                    <li>
                      <Link href="/equipment/excavators">
                        Excavators
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipment/graders">
                        Motor graders
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipment/rollers">
                        Rollers and compactors
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipment/bulldozers">
                        Bulldozers
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipment">
                        All equipment
                      </Link>
                    </li>
                    <li>
                      <Link href="/equipment#how-hire-works">
                        How hire works
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {" "}
            <div className="has">
              <Link
                className="l"
                href="/about"
                aria-current={active === 'about' ? 'page' : undefined}
                aria-haspopup="true"
                aria-expanded="false"
                aria-controls="p-ab"
              >
                About
              </Link>
              <div className="pan" id="p-ab">
                <div className="pa">
                  <div className="pt">
                    About
                  </div>
                  <p>
                    Shena Works is a Meru-based roads and building contractor that owns its earthmoving plant and works across Meru, Nairobi and the rest of Kenya.
                  </p>
                  <Link className="btn sec" href="/about">
                    About Shena Works
                  </Link>
                </div>
                <div className="pl">
                  <ul className="pg">
                    <li>
                      <Link href="/about">
                        Company
                      </Link>
                    </li>
                    <li>
                      <Link href="/about/leadership">
                        Leadership
                      </Link>
                    </li>
                    {showCredentials ? (
                      <li>
                        <Link href="/about/credentials-and-safety">
                          Credentials and safety
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                </div>
              </div>
            </div>
            {" "}
            {showInsights ? (
            <div className="has">
              <Link
                className="l"
                href="/insights"
                aria-current={active === 'insights' ? 'page' : undefined}
                aria-haspopup="true"
                aria-expanded="false"
                aria-controls="p-in"
              >
                Insights
              </Link>
              <div className="pan" id="p-in">
                <div className="pa">
                  <div className="pt">
                    Insights
                  </div>
                  <p>
                    Practical articles on roads, paving, plant hire and building, written from jobs we’ve done.
                  </p>
                  <Link className="btn sec" href="/insights">
                    All Insights
                  </Link>
                </div>
                <div className="pl">
                  <ul className="pg">
                    <li>
                      <Link href="/insights?category=roads-and-paving">
                        Roads and paving
                      </Link>
                    </li>
                    <li>
                      <Link href="/insights?category=equipment">
                        Equipment
                      </Link>
                    </li>
                    <li>
                      <Link href="/insights?category=building">
                        Building
                      </Link>
                    </li>
                    <li>
                      <Link href="/insights?category=planning-and-costs">
                        Planning and costs
                      </Link>
                    </li>
                    <li>
                      <Link href="/insights">
                        All articles
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            ) : null}
            {" "}
            <Link className="l" href="/contact" aria-current={active === 'contact' ? 'page' : undefined}>
              Contact
            </Link>
          </nav>
          {" "}
          <Link className="btn pri hq" href="/contact?type=project">
            Request a quote
          </Link>
          {" "}
          <button className="menu-btn" id="mb" aria-expanded="false" aria-controls="dr" aria-label="Open menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path id="mi" d="M3 7h18M3 12h18M3 17h18"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
