import { SiteImage } from '@/components/site/SiteImage'
import Link from 'next/link'
/* eslint-disable @next/next/no-img-element */
// Converted from docs/reference/index.html via .parity/generated/index/main.index.tsx
import React from 'react'
import { HomeBehaviors } from './HomeBehaviors'

export interface HomeServiceItem {
  category: string
  title: string
  href: string
  summary: string
  imageSrc: string
  imageAlt: string
}

export interface HomeProjectItem {
  tags: string
  category: string
  title: string
  href: string
  location: string
  imageSrc: string
  imageAlt: string
}

export interface HomeEquipmentItem {
  category: string
  title: string
  href: string
  summary: string
  imageSrc: string
  imageAlt: string
}

export interface HomeWhyItem {
  number: string
  title: string
  body: string
}

export type HomeInsightCard =
  | {
      kind: 'article'
      category: string
      title: string
      href: string
      excerpt: string
      imageSrc: string
      imageAlt: string
    }
  | {
      kind: 'promo'
      heading: string
      body: string
      ctaLabel: string
      ctaHref: string
    }

export interface HomeLocationItem {
  overline: string
  title: string
  body: string
  linkLabel: string
  href: string
}

export interface HomeViewProps {
  hero: {
    imageSrc: string
    imageAlt: string
    srPrefix: string
    headlineLead: string
    headlineStrong: string
    primaryCtaLabel: string
    primaryCtaHref: string
    secondaryCtaLabel: string
    secondaryCtaHref: string
  }
  intents: Array<{
    number: string
    title: string
    body: string
    href: string
  }>
  statement?: {
    layer1ImageSrc: string
    layer1ImageAlt: string
    layer1Lead: string
    layer1Strong: string
    layer2ImageSrc: string
    layer2ImageAlt: string
    layer2Lead: string
    layer2Strong: string
  } | null
  servicesSection: {
    overline: string
    heading: string
    lead: string
    allLabel: string
    allHref: string
    items: HomeServiceItem[]
  }
  projectsSection: {
    overline: string
    heading: string
    lead: string
    chips: Array<{ filter: string; label: string }>
    items: HomeProjectItem[]
    allLabel: string
    allHref: string
  }
  equipmentSection?: {
    overline: string
    heading: string
    lead: string
    ctaLabel: string
    ctaHref: string
    items: HomeEquipmentItem[]
  } | null
  whySection?: {
    imageSrc: string
    imageAlt: string
    overline: string
    heading: string
    items: HomeWhyItem[]
    ctaLabel: string
    ctaHref: string
  } | null
  insightsSection?: {
    heading: string
    allLabel: string
    allHref: string
    cards: HomeInsightCard[]
  } | null
  locationsSection: {
    heading: string
    items: HomeLocationItem[]
  }
  ctaSection: {
    imageSrc: string
    imageAlt: string
    headingLead: string
    headingStrong: string
    ctaLabel: string
    ctaHref: string
    cardOverline: string
    cardHeading: string
    phoneDisplay: string
    phoneHref: string
    whatsappHref: string
  }
}

export function HomeView(props: HomeViewProps) {
  const {
    hero,
    intents,
    statement,
    servicesSection,
    projectsSection,
    equipmentSection,
    whySection,
    insightsSection,
    locationsSection,
    ctaSection,
  } = props

  return (
    <main id="main">
      <HomeBehaviors />
      {" "}
      <section className="hero u-padding-0" data-surface="photo">
        <div className="ph">
          <SiteImage src={hero.imageSrc} alt={hero.imageAlt} priority />
        </div>
        {" "}
        <div className="wrap">
          <h1 className="d">
            <span className="sr">
              {hero.srPrefix}
            </span>
            {hero.headlineLead}
            <strong>
              {hero.headlineStrong}
            </strong>
          </h1>
          {" "}
          <div className="btns">
            <Link className="btn pri" href={hero.primaryCtaHref}>
              {hero.primaryCtaLabel}
            </Link>
            {" "}
            <Link className="btn out" href={hero.secondaryCtaHref}>
              {hero.secondaryCtaLabel}
            </Link>
          </div>
        </div>
      </section>
      {" "}
      {" "}
      <section className="intent" aria-labelledby="intent-h">
        <div className="wrap">
          <h2 className="sr" id="intent-h">
            What do you need?
          </h2>
          {" "}
          <ul>
            {intents.map((item, idx) => (
              <React.Fragment key={item.number}>
                {idx > 0 ? " " : null}
                <li>
                  <Link href={item.href}>
                    <span className="over">
                      {item.number}
                    </span>
                    <span className="h4">
                      {item.title}
                    </span>
                    <p className="sm">
                      {item.body}
                    </p>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12h16m-6-6 6 6-6 6"></path>
                    </svg>
                  </Link>
                </li>
              </React.Fragment>
            ))}
          </ul>
        </div>
      </section>
      {" "}
      {" "}
      {" "}
      {statement ? (
        <section className="stmt" aria-label="How we work">
          <div className="stmt-run">
            <div className="stmt-stick">
              <div className="stmt-layer l1">
                <div className="ph">
                  <SiteImage src={statement.layer1ImageSrc} alt={statement.layer1ImageAlt} />
                </div>
                <p className="d">
                  {statement.layer1Lead}
                  <strong>
                    {statement.layer1Strong}
                  </strong>
                </p>
              </div>
              {" "}
              <div className="stmt-layer l2">
                <div className="ph warm">
                  <SiteImage src={statement.layer2ImageSrc} alt={statement.layer2ImageAlt} />
                </div>
                <p className="d">
                  {statement.layer2Lead}
                  <strong>
                    {statement.layer2Strong}
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      {" "}
      <section id="services" aria-labelledby="sv-h">
        <div className="wrap">
          <div className="intro">
            <div>
              <p className="over">
                {servicesSection.overline}
              </p>
              {" "}
              <h2 className="h2 u-margin-8px-0-16px" id="sv-h">
                {servicesSection.heading}
              </h2>
              {" "}
              <p className="lead">
                {servicesSection.lead}
              </p>
            </div>
            {" "}
            <Link className="arrow" href={servicesSection.allHref}>
              {servicesSection.allLabel + " "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12h16m-6-6 6 6-6 6"></path>
              </svg>
            </Link>
          </div>
          {" "}
          <div className="grid c3">
            {servicesSection.items.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 ? " " : null}
                <article className="card">
                  <div className="ph warm r43">
                    <SiteImage src={item.imageSrc} alt={item.imageAlt} />
                  </div>
                  <p className="over">
                    {item.category}
                  </p>
                  <h3 className="h4">
                    <Link href={item.href}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="sm">
                    {item.summary}
                  </p>
                </article>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
      {" "}
      {" "}
      <section data-surface="subtle" aria-labelledby="pj-h" className="u-background-var-g100">
        <div className="wrap">
          <div className="intro">
            <div>
              <p className="over">
                {projectsSection.overline}
              </p>
              {" "}
              <h2 className="h2 u-margin-8px-0-16px" id="pj-h">
                {projectsSection.heading}
              </h2>
              {" "}
              <p className="lead">
                {projectsSection.lead}
              </p>
            </div>
          </div>
          {" "}
          <div className="chips" role="group" aria-label="Filter projects">
            {projectsSection.chips.map((chip, idx) => (
              <React.Fragment key={chip.filter}>
                {idx > 0 ? " " : null}
                <button className="chip" aria-pressed={idx === 0 ? "true" : "false"} data-f={chip.filter}>
                  {chip.label}
                </button>
              </React.Fragment>
            ))}
          </div>
          {" "}
          <p className="sr" id="pcount" aria-live="polite"></p>
          {" "}
          <div className="grid c3" id="pgrid">
            {projectsSection.items.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 ? " " : null}
                <article className="card pcard" data-t={item.tags}>
                  <div className="ph r43">
                    <SiteImage src={item.imageSrc} alt={item.imageAlt} />
                  </div>
                  <p className="over u-color-var-ink-600">
                    {item.category}
                  </p>
                  <h3 className="h4">
                    <Link href={item.href}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="xs">
                    {item.location}
                  </p>
                </article>
              </React.Fragment>
            ))}
          </div>
          {" "}
          <div className="more">
            <Link className="btn sec" href={projectsSection.allHref}>
              {projectsSection.allLabel}
            </Link>
          </div>
        </div>
      </section>
      {" "}
      {" "}
      {equipmentSection && equipmentSection.items.length > 0 ? (
        <section className="eq spacious" data-surface="dark" aria-labelledby="eq-h">
          <div className="wrap">
            <div className="intro">
              <div>
                <p className="over">
                  {equipmentSection.overline}
                </p>
                {" "}
                <h2 className="h2 u-margin-8px-0-16px" id="eq-h">
                  {equipmentSection.heading}
                </h2>
                {" "}
                <p className="lead">
                  {equipmentSection.lead}
                </p>
              </div>
              {" "}
              <Link className="btn out" href={equipmentSection.ctaHref}>
                {equipmentSection.ctaLabel}
              </Link>
            </div>
            {" "}
            <div className="grid c3">
              {equipmentSection.items.map((item, idx) => (
                <React.Fragment key={item.href}>
                  {idx > 0 ? " " : null}
                  <article className="card">
                    <div className="ph warm r43">
                      <SiteImage src={item.imageSrc} alt={item.imageAlt} />
                    </div>
                    <p className="over">
                      {item.category}
                    </p>
                    <h3 className="h4">
                      <Link href={item.href}>
                        {item.title}
                      </Link>
                    </h3>
                    <p className="xs u-9a04d71d">
                      {item.summary}
                    </p>
                  </article>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      {" "}
      {whySection && whySection.items.length > 0 ? (
        <section className="why u-padding-top-80px" aria-labelledby="why-h">
          <div className="split">
            <div className="ph grey">
              <SiteImage src={whySection.imageSrc} alt={whySection.imageAlt} />
            </div>
            {" "}
            <div className="panel" data-surface="dark">
              <p className="over">
                {whySection.overline}
              </p>
              {" "}
              <h2 className="h3" id="why-h">
                {whySection.heading}
              </h2>
              {" "}
              <ol>
                {whySection.items.map((item, idx) => (
                  <React.Fragment key={item.number}>
                    {idx > 0 ? " " : null}
                    <li>
                      <b>
                        {item.number}
                      </b>
                      <strong>
                        {item.title}
                      </strong>
                      <span className="sm">
                        {item.body}
                      </span>
                    </li>
                  </React.Fragment>
                ))}
              </ol>
              {" "}
              <Link className="btn out" href={whySection.ctaHref}>
                {whySection.ctaLabel}
              </Link>
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      {" "}
      {" "}
      {insightsSection && insightsSection.cards.length > 0 ? (
        <section className="ins" aria-labelledby="in-h">
          <div className="wrap">
            <div className="ins-head">
              <h2 className="h2" id="in-h">
                {insightsSection.heading}
              </h2>
              {" "}
              <div className="ins-ctl">
                <Link className="btn pri" href={insightsSection.allHref}>
                  {insightsSection.allLabel}
                </Link>
                {" "}
                <div className="ins-arr">
                  <button type="button" id="in-p" aria-label="Previous articles" disabled>
                    <svg className="ic chev rot" viewBox="0 0 8 16" aria-hidden="true">
                      <use href="#chevron"></use>
                    </svg>
                  </button>
                  {" "}
                  <button type="button" id="in-n" aria-label="Next articles">
                    <svg className="ic chev" viewBox="0 0 8 16" aria-hidden="true">
                      <use href="#chevron"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            {" "}
            <div className="ins-track" id="in-t" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Recent Insights">
              {insightsSection.cards.map((card, idx) =>
                card.kind === 'promo' ? (
                  <article className="icard ipromo" key={`promo-${idx}`}>
                    <div>
                      <h3>
                        {card.heading}
                      </h3>
                      <p>
                        {card.body}
                      </p>
                      <Link className="btn sec" href={card.ctaHref}>
                        {card.ctaLabel}
                      </Link>
                    </div>
                  </article>
                ) : (
                  <article className="icard" key={card.href}>
                    <div className="ph">
                      <SiteImage src={card.imageSrc} alt={card.imageAlt} />
                    </div>
                    <p className="over">
                      {card.category}
                    </p>
                    <h3 className="h4">
                      <Link href={card.href}>
                        {card.title}
                      </Link>
                    </h3>
                    <p className="sm">
                      {card.excerpt}
                    </p>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      {" "}
      <section className="loc" data-surface="subtle" aria-labelledby="loc-h">
        <div className="wrap">
          <h2 className="h2" id="loc-h">
            {locationsSection.heading}
          </h2>
          {" "}
          <div className="cols u-margin-top-32px">
            {locationsSection.items.map((loc, idx) => (
              <React.Fragment key={loc.href}>
                {idx > 0 ? " " : null}
                <div>
                  <p className="over">
                    {loc.overline}
                  </p>
                  {" "}
                  <h3 className="h3">
                    {loc.title}
                  </h3>
                  {" "}
                  <p className="sm">
                    {loc.body}
                  </p>
                  {" "}
                  <div className="links">
                    <Link className="arrow" href={loc.href}>
                      {loc.linkLabel + " "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 12h16m-6-6 6 6-6 6"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
      {" "}
      {" "}
      <section className="cta u-padding-top-80px" aria-labelledby="cta-h">
        <div className="grid16">
          <div className="cta-photo" data-surface="photo">
            <div className="ph">
              <SiteImage src={ctaSection.imageSrc} alt={ctaSection.imageAlt} />
            </div>
            {" "}
            <div className="in">
              <h2 className="d" id="cta-h">
                {ctaSection.headingLead}
                <strong>
                  {ctaSection.headingStrong}
                </strong>
              </h2>
              {" "}
              <Link className="btn pri" href={ctaSection.ctaHref}>
                {ctaSection.ctaLabel}
              </Link>
            </div>
          </div>
          {" "}
          <aside className="cta-card">
            <div className="box">
              <p className="over">
                {ctaSection.cardOverline}
              </p>
              {" "}
              <h3 className="h4">
                {ctaSection.cardHeading}
              </h3>
              {" "}
              <p className="num">
                {ctaSection.phoneDisplay}
              </p>
              {" "}
              <div className="btns">
                <a className="btn sec" href={ctaSection.phoneHref}>
                  Call
                </a>
                {" "}
                <a className="btn outl" href={ctaSection.whatsappHref} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
