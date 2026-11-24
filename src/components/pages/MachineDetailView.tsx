import React from 'react'
import Link from 'next/link'
import { SiteImage } from '@/components/site/SiteImage'
import { resolveParityImg } from '@/lib/parityImages'
import { MachineDetailBehaviors } from './PageBehaviors'
import { LiveFormNoscript, LiveFormTurnstile } from '@/components/site/LiveFormProtections'

export interface MachineDetailViewProps {
  name: string
  categoryName: string
  categorySingular: string
  categoryHref: string
  availabilityLabel: string
  summary: string
  whatsappHref: string
  sourcePage: string
  defaultEquipmentOption: string
  gallery: Array<{ src: string; alt: string }>
  uses: Array<{ title: string; description: string }>
  hireTerms: Array<{ term: string; value: string }>
  otherMachines: Array<{
    href: string
    imageSrc: string
    imageAlt: string
    categoryName: string
    name: string
    meta: string
    availabilityLabel: string
  }>
}

export const MACHINE_FIXTURE_PROPS: MachineDetailViewProps = {
  name: 'Crawler Excavator',
  categoryName: 'Excavators',
  categorySingular: 'Excavator',
  categoryHref: '/equipment/excavators',
  availabilityLabel: 'Available',
  summary: 'Bulk excavation, culvert trenches, dam digging, quarry loading and demolition, hired with our own operator.',
  whatsappHref:
    'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20would%20like%20to%20hire%20the%20Crawler%20Excavator.',
  sourcePage: '/equipment/excavators/crawler-excavator',
  defaultEquipmentOption: 'Crawler excavator',
  gallery: [
    { src: '/parity/img/25559747.jpg', alt: 'Crawler Excavator, image 1 of 3' },
    { src: '/parity/img/8809466.jpg', alt: 'Crawler Excavator, image 2 of 3' },
    { src: '/parity/img/25559747.jpg', alt: 'Crawler Excavator, image 3 of 3' },
  ],
  uses: [
    { title: 'Foundation and basement excavation', description: 'Digging pad bases, strip trenches and deep basements cleanly to level.' },
    { title: 'Road drainage and culvert trenches', description: 'Excavating side-drain channels, culvert crossings and soak pits.' },
    { title: 'Dam digging and water pans', description: 'Excavating and shaping farm dams, reservoirs and water pans.' },
    { title: 'Quarry and tipper loading', description: 'High-output loading of murram, ballast, hardcore and spoil into tippers.' },
    { title: 'Bush clearing and stump removal', description: 'Uprooting trees, boulders and old foundations before construction.' },
  ],
  hireTerms: [
    { term: 'Operator', value: 'Included. The machine is hired only with a Shena-trained operator' },
    { term: 'Fuel', value: 'Dry or wet rate, stated on your quote' },
    { term: 'Transport', value: 'Low-loader mobilisation and demobilisation quoted from our Meru yard to your site' },
    { term: 'Service area', value: 'Meru County, Tharaka-Nithi, Isiolo, Laikipia, Nyeri, Embu, Kirinyaga and across Kenya by arrangement for longer hires' },
  ],
  otherMachines: [
    {
      href: '/equipment/graders/motor-grader',
      imageSrc: '/parity/img/8809464.jpg',
      imageAlt: 'Motor grader levelling a dirt road',
      categoryName: 'Motor graders',
      name: 'Motor grader',
      meta: 'Road grading, camber shaping, murram spreading, V-drain cutting, site levelling',
      availabilityLabel: 'Available',
    },
    {
      href: '/equipment/rollers/vibratory-roller',
      imageSrc: '/parity/img/27390316.jpg',
      imageAlt: 'Single-drum vibratory roller compacting a road',
      categoryName: 'Rollers and compactors',
      name: 'Single-drum vibratory roller',
      meta: 'Subgrade, murram road and commercial compound sub-base compaction',
      availabilityLabel: 'Available',
    },
    {
      href: '/equipment/bulldozers/crawler-bulldozer',
      imageSrc: '/parity/img/37333412.jpg',
      imageAlt: 'Road construction crew and equipment working on a road',
      categoryName: 'Bulldozers',
      name: 'Crawler bulldozer',
      meta: 'Heavy bush clearing, ripping, cut-and-fill earthworks and dam pushing',
      availabilityLabel: 'Available',
    },
  ],
}

export function MachineDetailView({
  parityMode = false,
  data = MACHINE_FIXTURE_PROPS,
}: {
  parityMode?: boolean
  data?: MachineDetailViewProps
}) {
  return (
    <main id="main">
      <MachineDetailBehaviors />
      <section aria-label={data.name}>
        <div className="wrap mhead">
          <div className="gal" id="gal" role="region" aria-roledescription="carousel" aria-label="Machine gallery" tabIndex={0}>
            <div className="mtrack" id="gt">
              {data.gallery.map((img, idx) => (
                <div className="ph" key={`${img.src}-${idx}`}>
                  <SiteImage src={resolveParityImg(img.src, parityMode)} alt={img.alt} priority={idx === 0} />
                </div>
              ))}
            </div>
            {" "}
            <div className="mctl">
              <button type="button" id="gp" aria-label="Previous image">
                <svg className="ic chev rot" viewBox="0 0 8 16" aria-hidden="true">
                  <use href="#chevron"></use>
                </svg>
              </button>
              <span className="ct" id="gc" aria-live="polite">
                {`1 / ${data.gallery.length}`}
              </span>
              <button type="button" id="gn" aria-label="Next image">
                <svg className="ic chev" viewBox="0 0 8 16" aria-hidden="true">
                  <use href="#chevron"></use>
                </svg>
              </button>
            </div>
          </div>
          {" "}
          <div className="minfo">
            <nav className="crumbs dk u-margin-0" aria-label="Breadcrumb">
              <Link href="/">
                Home
              </Link>
              <span aria-hidden="true">
                /
              </span>
              <Link href="/equipment">
                Equipment
              </Link>
              <span aria-hidden="true">
                /
              </span>
              <Link href={data.categoryHref}>
                {data.categoryName}
              </Link>
              <span aria-hidden="true">
                /
              </span>
              <span aria-current="page">
                {data.name}
              </span>
            </nav>
            {" "}
            <p className="over">
              {data.categorySingular}
            </p>
            {" "}
            <h1 className="h1">
              {data.name}
            </h1>
            {" "}
            <p className="avl">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m5 12 5 5 9-10"></path>
              </svg>
              {`Availability: ${data.availabilityLabel}`}
            </p>
            {" "}
            <p className="sm u-max-width-30em">
              {data.summary}
            </p>
            {" "}
            <div className="btns">
              <a className="btn pri" href="#enquiry">
                Request hire
              </a>
              <a className="btn outl" href={data.whatsappHref} target="_blank" rel="noopener">
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>
      {" "}
      {data.uses.length > 0 ? (
        <section data-surface="subtle" aria-labelledby="us-h" className="u-background-var-g100_padding-64px-0">
          <div className="wrap">
            <h2 className="h2" id="us-h">
              Typical uses
            </h2>
            <ul className="scope">
              {data.uses.map((u) => (
                <li key={u.title}>
                  <h3 className="h4">
                    {u.title}
                  </h3>
                  <p className="sm">
                    {u.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {" "}
      <section aria-labelledby="ht-h" className="u-padding-64px-0">
        <div className="wrap">
          <h2 className="h2 u-margin-bottom-32px" id="ht-h">
            Hire terms
          </h2>
          <dl className="kf">
            {data.hireTerms.map((term) => (
              <div key={term.term}>
                <dt>
                  {term.term}
                </dt>
                <dd>
                  {term.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {" "}
      <section id="enquiry" aria-labelledby="en-h" className="u-background-var-g100_padding-64px-0-80px">
        <div className="wrap">
          <p className="over">
            Request hire
          </p>
          <h2 className="h2 u-margin-8px-0-16px" id="en-h">
            {`Hire the ${data.name}`}
          </h2>
          {" "}
          <p className="lead u-font-size-18px_line-height-26px_max-width-34em">
            Tell us the machine, dates and site. We’ll confirm availability and price.
          </p>
          {" "}
          <form className="form f" id="hf" method="post" action="/api/enquiry" noValidate>
            <LiveFormNoscript parityMode={parityMode} whatsappHref={data.whatsappHref} />
            <div className="sum" id="sum" role="alert" tabIndex={-1} hidden>
              <h3>
                Please fix these before sending
              </h3>
              <ul id="sl"></ul>
            </div>
            {" "}
            <p className="help u-margin-0">
              * required
            </p>
            {" "}
            <input type="hidden" name="type" value="hire" />
            <input type="hidden" name="sourcePage" value={data.sourcePage} />
            {" "}
            <div className="hp" aria-hidden="true">
              <label>
                Company website
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {" "}
            <div className="row2">
              <div>
                <label htmlFor="name">
                  Your name *
                </label>
                <input id="name" name="name" type="text" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="phone">
                  Phone number *
                </label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" required aria-describedby="ph-h" />
                <p className="help" id="ph-h">
                  We’ll call or WhatsApp you on this number.
                </p>
              </div>
            </div>
            {" "}
            <div className="row2">
              <div>
                <label htmlFor="email">
                  Email (optional)
                </label>
                <input id="email" name="email" type="email" autoComplete="email" />
              </div>
              <div>
                <label htmlFor="org">
                  Company or organisation (optional)
                </label>
                <input id="org" name="organisation" type="text" autoComplete="organization" />
              </div>
            </div>
            {" "}
            <div className="row2">
              <div>
                <label htmlFor="equipment">
                  Machine *
                </label>
                <select id="equipment" name="equipment" required defaultValue={data.defaultEquipmentOption}>
                  <option value="">
                    Choose a machine or type
                  </option>
                  <option>
                    Any excavator
                  </option>
                  <option>
                    Any motor grader
                  </option>
                  <option>
                    Any roller
                  </option>
                  <option>
                    Any bulldozer
                  </option>
                  <option>
                    Crawler excavator
                  </option>
                  <option>
                    Motor grader
                  </option>
                  <option>
                    Single-drum vibratory roller
                  </option>
                  <option>
                    Crawler bulldozer
                  </option>
                </select>
              </div>
              <div>
                <label htmlFor="location">
                  Site location *
                </label>
                <input id="location" name="location" type="text" autoComplete="address-level2" required aria-describedby="lc-h" />
                <p className="help" id="lc-h">
                  Town, area or road, e.g. Makutano, Meru.
                </p>
              </div>
            </div>
            {" "}
            <div className="row2">
              <div>
                <label htmlFor="start">
                  Start date *
                </label>
                <input id="start" name="hireStart" type="date" required />
              </div>
              <div>
                <label htmlFor="dur">
                  How long do you need it? *
                </label>
                <select id="dur" name="hireDuration" required>
                  <option value="">
                    Choose a duration
                  </option>
                  <option>
                    1 day
                  </option>
                  <option>
                    2–6 days
                  </option>
                  <option>
                    1–2 weeks
                  </option>
                  <option>
                    2–4 weeks
                  </option>
                  <option>
                    More than a month
                  </option>
                  <option>
                    Not sure
                  </option>
                </select>
              </div>
            </div>
            {" "}
            <div>
              <label htmlFor="msg">
                Anything we should know about the site or work? (optional)
              </label>
              <textarea id="msg" name="message" maxLength={3000} />
            </div>
            {" "}
            <div className="chk">
              <input type="checkbox" id="consent" name="consent" required />
              <label htmlFor="consent">
                {"I agree that Shena Works may use these details to respond to my enquiry, as described in the "}
                <Link href="/privacy">
                  privacy notice
                </Link>
                . *
              </label>
            </div>
            {" "}
            <LiveFormTurnstile parityMode={parityMode} />
            <div>
              <button className="btn pri" type="submit">
                Request hire
              </button>
            </div>
          </form>
        </div>
      </section>
      {" "}
      {data.otherMachines.length > 0 ? (
        <section aria-labelledby="om-h" className="u-padding-64px-0-80px">
          <div className="wrap">
            <h2 className="h2 u-margin-bottom-40px" id="om-h">
              Other machines
            </h2>
            <div className="grid c3">
              {data.otherMachines.map((m) => (
                <article className="card mc" key={m.href}>
                  <div className="ph r43">
                    <SiteImage src={resolveParityImg(m.imageSrc, parityMode)} alt={m.imageAlt} />
                  </div>
                  <p className="over">
                    {m.categoryName}
                  </p>
                  <h3 className="h4">
                    <Link href={m.href}>
                      {m.name}
                    </Link>
                  </h3>
                  <p className="meta">
                    {m.meta}
                  </p>
                  <p className="av">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="m5 12 5 5 9-10"></path>
                    </svg>
                    {m.availabilityLabel}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  )
}
