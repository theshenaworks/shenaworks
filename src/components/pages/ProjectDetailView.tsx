import React from 'react'
import Link from 'next/link'
import { SiteImage } from '@/components/site/SiteImage'
import { resolveParityImg } from '@/lib/parityImages'
import { PROJECT_FIXTURE_PROPS } from '@/content/fixtures/project'
import { ProjectDetailBehaviors } from './PageBehaviors'

export interface ProjectLinkItem {
  href: string
  label: string
}

export interface ProjectStatItem {
  value: string
  label: string
}

export interface ProjectGallerySlide {
  src: string
  alt: string
  caption: string
}

export interface RelatedProjectCard {
  href: string
  imageSrc: string
  category: string
  title: string
  location: string
}

export interface ProjectDetailViewProps {
  title: string
  locationLabel: string
  heroImage: { src: string; alt: string }
  clientType: string
  status: string
  role: string
  deliveringCompany: string
  servicesTop: ProjectLinkItem[]
  brief: string
  work: string
  result: string
  contact: {
    name: string
    role: string
    address: string
    phoneHref: string
    phoneAriaLabel: string
    whatsappHref: string
    whatsappAriaLabel: string
    emailHref: string
  }
  stats: ProjectStatItem[]
  gallery: ProjectGallerySlide[]
  equipmentUsed: ProjectLinkItem[]
  relatedServices: ProjectLinkItem[]
  relatedProjects: RelatedProjectCard[]
  cta: {
    imageSrc: string
    imageAlt: string
    quoteHref: string
    phoneDisplay: string
    phoneHref: string
    whatsappHref: string
  }
}

export function ProjectDetailView({
  parityMode = false,
  data = PROJECT_FIXTURE_PROPS,
}: {
  parityMode?: boolean
  data?: ProjectDetailViewProps
}) {
  const totalSlidesLabel = String(data.gallery.length).padStart(2, '0')

  return (
    <main id="main">
      <ProjectDetailBehaviors />
      <div className="ph himg">
        <SiteImage src={resolveParityImg(data.heroImage.src, parityMode)} alt={data.heroImage.alt} priority />
      </div>
      {" "}
      <section className="tblock">
        <div className="wrap">
          <nav className="crumbs dk" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <Link href="/projects">
              Projects
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span aria-current="page">
              {data.title}
            </span>
          </nav>
          {" "}
          <p className="over">
            Projects
          </p>
          {" "}
          <h1 className="h1 u-color-var-ink-900_max-width-14em">
            {data.title}
          </h1>
          {" "}
          <p className="loc">
            {data.locationLabel}
          </p>
          {" "}
          <dl className="kf">
            <div>
              <dt>
                Client type
              </dt>
              <dd>
                {data.clientType}
              </dd>
            </div>
            {" "}
            <div>
              <dt>
                Status
              </dt>
              <dd>
                {data.status}
              </dd>
            </div>
            {" "}
            <div>
              <dt>
                Shena’s role
              </dt>
              <dd>
                {data.role}
              </dd>
            </div>
            {" "}
            <div>
              <dt>
                Delivered by
              </dt>
              <dd>
                {data.deliveringCompany}
              </dd>
            </div>
            {" "}
            {data.servicesTop.length > 0 ? (
              <div className="wide">
                <dt>
                  Services
                </dt>
                <dd>
                  <ul>
                    {data.servicesTop.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href}>
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>
      {" "}
      <section className="pbody">
        <div className="wrap">
          <div className="prose">
            <h2 className="h2">
              The brief
            </h2>
            {" "}
            <p>
              {data.brief}
            </p>
            {" "}
            <h2 className="h2">
              The work
            </h2>
            {" "}
            <p>
              {data.work}
            </p>
            {" "}
            <h2 className="h2">
              The result
            </h2>
            {" "}
            <p>
              {data.result}
            </p>
          </div>
          {" "}
          <aside className="pcon" aria-label="Contact">
            <div className="pcon-in">
              <div className="ph grey pcon-ph" data-note=""></div>
              {" "}
              <h2 className="pcon-n">
                {data.contact.name}
              </h2>
              <p className="pcon-r">
                {data.contact.role}
              </p>
              <p className="pcon-a">
                {data.contact.address}
              </p>
              {" "}
              <ul className="pcon-ic">
                <li>
                  <a href={data.contact.phoneHref} aria-label={data.contact.phoneAriaLabel}>
                    <svg className="ic" viewBox="0 0 24 25" aria-hidden="true">
                      <use href="#telephone"></use>
                    </svg>
                  </a>
                </li>
                {" "}
                <li>
                  <a href={data.contact.whatsappHref} target="_blank" rel="noopener" aria-label={data.contact.whatsappAriaLabel}>
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                      <use href="#whatsapp"></use>
                    </svg>
                  </a>
                </li>
                {" "}
                <li>
                  <a href={data.contact.emailHref} aria-label="Email Shena Works">
                    <svg className="ic" viewBox="0 0 24 20" aria-hidden="true">
                      <use href="#email"></use>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
      {" "}
      {data.stats.length > 0 ? (
        <section className="stats" aria-label="Key figures">
          <div className="wrap">
            <ul className="stat-row">
              {data.stats.map((st, idx) => (
                <React.Fragment key={`${st.value}-${st.label}-${idx}`}>
                  {idx > 0 ? " " : null}
                  <li>
                    <p className="stat-n">
                      {st.value}
                    </p>
                    <p className="stat-c">
                      {st.label}
                    </p>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {" "}
      {data.gallery.length > 0 ? (
        <section className="gx-sec" aria-labelledby="gal-h">
          <h2 className="sr" id="gal-h">
            Gallery
          </h2>
          {" "}
          <div className="gx" id="gx" role="region" aria-roledescription="carousel" aria-label="Project gallery">
            <div className="gx-frame">
              <div className="gx-track" id="gxt" tabIndex={0}>
                {data.gallery.map((slide, idx) => (
                  <figure className={idx === 0 ? "gx-slide on" : "gx-slide"} key={`${slide.src}-${idx}`}>
                    <div className="ph">
                      <SiteImage
                        src={resolveParityImg(slide.src, parityMode)}
                        alt={slide.alt}
                        priority={idx < 2}
                      />
                    </div>
                    <figcaption>
                      {slide.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
              {" "}
              <button className="gx-btn gx-prev" id="gxp" type="button" aria-label="Previous image">
                <svg className="ic chev rot" viewBox="0 0 8 16" aria-hidden="true">
                  <use href="#chevron"></use>
                </svg>
              </button>
              {" "}
              <button className="gx-btn gx-next" id="gxn" type="button" aria-label="Next image">
                <svg className="ic chev" viewBox="0 0 8 16" aria-hidden="true">
                  <use href="#chevron"></use>
                </svg>
              </button>
            </div>
            {" "}
            <div className="gx-meta">
              <p className="gx-prog" id="gxg" aria-live="polite">
                01
                <span className="sl">
                  {" / "}
                </span>
                {totalSlidesLabel}
              </p>
              <p className="gx-cap" id="gxc">
                {data.gallery[0].caption}
              </p>
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      <section className="share-sec">
        <div className="wrap">
          <nav className="share-ic" aria-label="Share this project">
            <h2 className="over">
              Share
            </h2>
            <ul>
              <li>
                <a id="sh-wa" href="https://wa.me/" target="_blank" rel="noopener" aria-label="Share on WhatsApp">
                  <svg className="ic sm" viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#whatsapp"></use>
                  </svg>
                </a>
              </li>
              {" "}
              <li>
                <a id="sh-fb" href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener" aria-label="Share on Facebook">
                  <svg className="ic" viewBox="0 0 40 40" aria-hidden="true">
                    <use href="#facebook"></use>
                  </svg>
                </a>
              </li>
              {" "}
              <li>
                <a id="sh-li" href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener" aria-label="Share on LinkedIn">
                  <svg className="ic" viewBox="0 0 40 40" aria-hidden="true">
                    <use href="#linkedin"></use>
                  </svg>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </section>
      {" "}
      {(data.equipmentUsed.length > 0 || data.relatedServices.length > 0) ? (
        <section className="credits">
          <div className="wrap">
            <h2 className="sr">
              Project credits
            </h2>
            <dl className="kf">
              {data.equipmentUsed.length > 0 ? (
                <div>
                  <dt>
                    Equipment used
                  </dt>
                  <dd>
                    <ul>
                      {data.equipmentUsed.map((eq) => (
                        <li key={eq.href}>
                          <Link href={eq.href}>
                            {eq.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              {" "}
              {data.relatedServices.length > 0 ? (
                <div className="wide">
                  <dt>
                    Related services
                  </dt>
                  <dd>
                    <ul>
                      {data.relatedServices.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href}>
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </section>
      ) : null}
      {" "}
      {data.relatedProjects.length > 0 ? (
        <section className="ins" aria-labelledby="rl-h">
          <div className="wrap">
            <div className="ins-head">
              <h2 className="h2" id="rl-h">
                Related projects
              </h2>
              {" "}
              <div className="ins-ctl">
                <Link className="btn pri" href="/projects">
                  All projects
                </Link>
                <div className="ins-arr">
                  <button type="button" id="rl-p" aria-label="Previous projects" disabled>
                    <svg className="ic chev rot" viewBox="0 0 8 16" aria-hidden="true">
                      <use href="#chevron"></use>
                    </svg>
                  </button>
                  <button type="button" id="rl-n" aria-label="Next projects">
                    <svg className="ic chev" viewBox="0 0 8 16" aria-hidden="true">
                      <use href="#chevron"></use>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            {" "}
            <div className="ins-track" id="rl-t" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Related projects">
              {data.relatedProjects.map((rp) => (
                <article className="icard pcard" key={rp.href}>
                  <div className="ph">
                    <SiteImage src={resolveParityImg(rp.imageSrc, parityMode)} alt="" />
                  </div>
                  <p className="over">
                    {rp.category}
                  </p>
                  <h3 className="h4">
                    <Link href={rp.href}>
                      {rp.title}
                    </Link>
                  </h3>
                  <p className="meta">
                    {rp.location}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      {" "}
      <section className="cta u-padding-top-80px" aria-labelledby="cta-h">
        <div className="grid16">
          <div className="cta-photo" data-surface="photo">
            <div className="ph">
              <SiteImage src={resolveParityImg(data.cta.imageSrc, parityMode)} alt={data.cta.imageAlt} />
            </div>
            {" "}
            <div className="in">
              <h2 className="d" id="cta-h">
                {"Planning something "}
                <strong>
                  similar?
                </strong>
              </h2>
              {" "}
              <Link className="btn pri" href={data.cta.quoteHref}>
                Request a quote
              </Link>
            </div>
          </div>
          {" "}
          <aside className="cta-card">
            <div className="box">
              <p className="over">
                Talk to us
              </p>
              {" "}
              <h3 className="h4">
                Call or WhatsApp
              </h3>
              {" "}
              <p className="num">
                {data.cta.phoneDisplay}
              </p>
              {" "}
              <div className="btns">
                <a className="btn sec" href={data.cta.phoneHref}>
                  Call
                </a>
                {" "}
                <a className="btn outl" href={data.cta.whatsappHref} target="_blank" rel="noopener">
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
