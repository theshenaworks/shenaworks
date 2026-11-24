import React from 'react'
import { SiteImage } from '@/components/site/SiteImage'
import Link from 'next/link'
/* eslint-disable @next/next/no-img-element */
import { resolveParityImg } from '@/lib/parityImages'
import { ServiceBehaviors } from './PageBehaviors'
import { LiveFormNoscript, LiveFormTurnstile } from '@/components/site/LiveFormProtections'

export interface ServiceDetailViewProps {
  breadcrumbs: {
    label: string
    href?: string
  }[]
  group: string
  heroHeadline: string
  heroLead: string
  heroImage: {
    src: string
    alt: string
  }
  ctaLabel: string
  whatsappUrl: string
  keyFacts: {
    term: string
    value: string
  }[]
  intro: string[]
  scope: {
    title: string
    description: string
  }[]
  subServices: {
    slug: string
    href: string
    imageSrc: string
    imageAlt: string
    group: string
    title: string
    summary: string
  }[]
  processHeading: string
  process: {
    title: string
    description: string
  }[]
  relatedProjectsHeading: string
  relatedProjectsHref: string
  relatedProjects: {
    slug: string
    imageSrc: string
    imageAlt: string
    servicesText: string
    title: string
    locationText: string
  }[]
  equipmentUsed: {
    slug: string
    categorySlug: string
    categoryLabel: string
    imageSrc: string
    imageAlt: string
    name: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
  formOverline: string
  formHeading: string
  formIntro: string
  formType: 'project' | 'consultation'
  serviceSlug: string
  sourcePage: string
  phoneDisplay: string
  phoneE164: string
  email: string
}

export const SERVICE_FIXTURE_PROPS: ServiceDetailViewProps = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Road construction and earthworks' },
  ],
  group: 'Roads and earthworks',
  heroHeadline: 'Road construction, grading, drainage and paving',
  heroLead:
    'We clear, grade, drain and surface access roads, estate roads, commercial compounds and feeder roads in Meru County, the Mount Kenya region and across Kenya by arrangement, using our own earthmoving and compaction plant.',
  heroImage: {
    src: '/parity/img/12267902.jpg',
    alt: 'A grader levelling a murram road',
  },
  ctaLabel: 'Request a road quote',
  whatsappUrl:
    'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20would%20like%20a%20quote%20for%20road%20construction%20and%20earthworks.',
  keyFacts: [
    {
      term: 'Where we work',
      value: 'Meru County, Mount Kenya region and across Kenya by arrangement',
    },
    {
      term: 'Typical projects',
      value:
        'Estate & rural access roads, commercial compounds, petrol stations, parking yards and county road rehabilitation',
    },
    {
      term: 'Surfaces',
      value:
        'Compacted murram/gravel, heavy-duty cabro blocks, surface dressing and hot-mix asphalt (tarmac)',
    },
    {
      term: 'Plant used',
      value: 'Excavators, motor graders, vibratory rollers and bulldozers from our own fleet',
    },
  ],
  intro: [
    'Most road failures in Kenya start below the surface: poor subgrade preparation, inadequate camber, or water that has nowhere to go during the rains. When we build or rehabilitate a road, we start with the ground and the drainage before we lay a stone.',
    'Because Shena Works owns and operates its own excavators, graders and rollers, we do not wait on third-party plant yards to clear a corridor, cut side drains or compact a sub-base. Whether you need a graded murram access road to a farm or lodge, a cabro-paved compound that takes heavy trucks, or tarmac and culvert works on an urban link road, one site team manages the earthworks, drainage and surfacing from setting out to final rolling.',
  ],
  scope: [
    {
      title: 'Earthworks and site clearing',
      description:
        'Bush clearing, topsoil stripping, cut-and-fill to level, and removal of unsuitable black cotton or soft soil.',
    },
    {
      title: 'Precision grading and gravelling',
      description:
        'Formation shaping, cross-fall (camber) grading with motor graders, murram/gravel spreading, watering and vibratory compaction.',
    },
    {
      title: 'Drainage and culverts',
      description:
        'Precast concrete pipe culverts, box culverts, concrete side drains (invert block and trapezoidal), mitre drains, headwalls and scour checks.',
    },
    {
      title: 'Cabro and interlocking block paving',
      description:
        '60 mm and 80 mm heavy-duty interlocking blocks on compacted quarry dust and sub-base for driveways, lounges, yards and petrol stations.',
    },
    {
      title: 'Tarmac and asphalt surfacing',
      description:
        'Prime coat, tack coat, asphalt concrete (AC) wearing course and surface dressing (chipping and bitumen) for urban and feeder roads.',
    },
    {
      title: 'Road repairs and rehabilitation',
      description:
        'Pothole cutting and patching, base reconstruction on failed sections, and shoulder re-grading.',
    },
    {
      title: 'Kerbs, channels and road furniture',
      description:
        'Precast concrete kerbs, channels, road markings, bollards and regulatory signage.',
    },
  ],
  subServices: [
    {
      slug: 'cabro-paving',
      href: '/services/road-construction-and-earthworks/cabro-paving',
      imageSrc: '/parity/img/33566707.jpg',
      imageAlt: 'Interlocking cabro paving blocks in warm sunlight',
      group: 'Roads and earthworks',
      title: 'Cabro paving',
      summary:
        '60 mm and 80 mm interlocking cabro paving with machine-compacted sub-base, concrete kerbs and storm drainage for commercial and residential compounds.',
    },
  ],
  processHeading: 'How a road construction job runs',
  process: [
    {
      title: 'Site walk and levels',
      description:
        'We walk the route or compound with you, check existing soil, water flow and access for low-loaders, and measure lengths and widths.',
    },
    {
      title: 'Specification and itemised quote',
      description:
        'We recommend the layer build-up (sub-base thickness, drainage, murram vs cabro vs tarmac) for your traffic load and give you an itemised quotation.',
    },
    {
      title: 'Earthworks, drainage and base',
      description:
        'Our plant clears, grades and compacts the formation, installs culverts and side drains, and builds up the compacted sub-base.',
    },
    {
      title: 'Surfacing, kerbs and handover',
      description:
        'We lay and compact the final surface, set kerbs and markings, clear the site and walk the finished road with you.',
    },
  ],
  relatedProjectsHeading: 'Road construction we’ve delivered',
  relatedProjectsHref: '/projects?service=road-construction-and-earthworks',
  relatedProjects: [
    {
      slug: 'the-black-perch-lounge',
      imageSrc: '/parity/img/16120138.jpg',
      imageAlt: 'The Black Perch Lounge interior with sofas and ambient lighting',
      servicesText:
        'General construction, Interior design, Cabro paving, Road construction, Project management',
      title: 'The Black Perch Lounge',
      locationText: 'Meru, KE',
    },
    {
      slug: 'the-pin-hideout',
      imageSrc: '/parity/img/29989994.jpg',
      imageAlt: 'Outdoor seating on a paved courtyard',
      servicesText: 'Road construction, Cabro paving, Project management',
      title: 'The Pin Hideout',
      locationText: 'Meru County, KE',
    },
    {
      slug: 'meru-access-road-grading-and-drainage',
      imageSrc: '/parity/img/8809466.jpg',
      imageAlt: 'Crew standing beside a road roller on a murram road',
      servicesText: 'Road construction',
      title: 'Access road grading, culverts and drainage',
      locationText: 'Meru County, KE',
    },
  ],
  equipmentUsed: [
    {
      slug: 'crawler-excavator',
      categorySlug: 'excavators',
      categoryLabel: 'Excavators',
      imageSrc: '/parity/img/25559747.jpg',
      imageAlt: 'Crawler excavator digging on site',
      name: 'Crawler excavator',
    },
    {
      slug: 'motor-grader',
      categorySlug: 'graders',
      categoryLabel: 'Motor graders',
      imageSrc: '/parity/img/8809464.jpg',
      imageAlt: 'Motor grader levelling a dirt road',
      name: 'Motor grader',
    },
    {
      slug: 'vibratory-roller',
      categorySlug: 'rollers',
      categoryLabel: 'Rollers and compactors',
      imageSrc: '/parity/img/27390316.jpg',
      imageAlt: 'Single-drum vibratory roller compacting a road',
      name: 'Single-drum vibratory roller',
    },
  ],
  faqs: [
    {
      question: 'Should I choose murram, cabro or tarmac for my access road?',
      answer:
        'It depends on gradient, traffic and budget. Well-compacted murram with proper side drains and culverts works well for farm and rural access roads on moderate slopes. Steep sections, commercial yards, lounges and estate roads carry less maintenance over time when paved with 60 mm or 80 mm cabro blocks or tarmac. We inspect the site first and price both options if you want to compare.',
    },
    {
      question: 'Why do you price drainage alongside the road surface?',
      answer:
        'Water is what destroys roads in Meru and central Kenya. Without side drains, mitre drains and culverts sized for heavy rain, runoff cuts channels through murram and washes out the bedding under cabro or tarmac. We always check where storm water enters and leaves the road.',
    },
    {
      question: 'What thickness of cabro blocks do I need?',
      answer:
        'Use 60 mm blocks for domestic driveways, footpaths and car parking. Use 80 mm heavy-duty interlocking blocks over a compacted crusher-run or stabilized sub-base where delivery trucks, tankers or buses will turn and park.',
    },
    {
      question: 'How do you price a road or paving job?',
      answer:
        'After visiting the site or reviewing your drawings/BoQ, we measure the area in square metres (m²) for paving and earthworks, and linear metres (m) for kerbs and drains, then quote per item including plant, materials and labour.',
    },
    {
      question: 'Can you work outside Meru County?',
      answer:
        'Yes. Our yard and plant are based in Meru, and we mobilise our machines by low-loader across the Mount Kenya region and anywhere in Kenya by arrangement.',
    },
  ],
  formOverline: 'Request a road quote',
  formHeading: 'Get a quote for road works or earthworks',
  formIntro:
    'Tell us the location, approximate length or area, and whether you need grading, drainage, cabro or tarmac.',
  formType: 'project',
  serviceSlug: 'road-construction-and-earthworks',
  sourcePage: '/services/road-construction-and-earthworks',
  phoneDisplay: '+254 718 971 896',
  phoneE164: '+254718971896',
  email: 'shenaworksltd@gmail.com',
}

// GENERATED by scripts/parity/html-to-tsx.mjs from road-construction-and-earthworks.html.
export function ServiceDetailView({
  parityMode = false,
  data,
}: {
  parityMode?: boolean
  data?: ServiceDetailViewProps
}) {
  const d = data ?? SERVICE_FIXTURE_PROPS

  return (
    <main id="main">
      <ServiceBehaviors />
      <section className="hero page u-padding-0" data-surface="photo">
        <div className="ph">
          <SiteImage src={resolveParityImg(d.heroImage.src, parityMode)} alt={d.heroImage.alt} priority />
        </div>
        {" "}
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            {d.breadcrumbs.map((b, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <span aria-hidden="true">
                    /
                  </span>
                )}
                {b.href ? (
                  <Link href={b.href}>
                    {b.label}
                  </Link>
                ) : (
                  <span aria-current="page">
                    {b.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
          {" "}
          <p className="over">
            {d.group}
          </p>
          {" "}
          <h1 className="h1 u-max-width-14em">
            {d.heroHeadline}
          </h1>
          {" "}
          <p className="lead u-margin-bottom-32px_max-width-34em">
            {d.heroLead}
          </p>
          {" "}
          <div className="btns">
            <a className="btn pri" href="#enquiry">
              {d.ctaLabel}
            </a>
            <a className="btn out" href={d.whatsappUrl} target="_blank" rel="noopener">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
      {" "}
      {d.keyFacts.length > 0 && (
        <section className="u-padding-48px-0-32px">
          <div className="wrap">
            <h2 className="sr">
              Key facts
            </h2>
            <dl className="kf">
              {d.keyFacts.map((kf, idx) => (
                <div key={idx}>
                  <dt>
                    {kf.term}
                  </dt>
                  <dd>
                    {kf.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}
      {" "}
      {d.intro.length > 0 && (
        <section className="u-padding-32px-0-64px">
          <div className="wrap">
            <div className="prose">
              {d.intro.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'lead u-font-size-20px_line-height-30px' : undefined}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}
      {" "}
      {d.scope.length > 0 && (
        <section aria-labelledby="sc-h" className="u-padding-0-0-64px">
          <div className="wrap">
            <h2 className="h2" id="sc-h">
              What we do
            </h2>
            <ul className="scope">
              {d.scope.map((item, idx) => (
                <li key={idx}>
                  <h3 className="h4">
                    {item.title}
                  </h3>
                  <p className="sm">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {" "}
      {d.subServices.length > 0 && (
        <section data-surface="subtle" aria-labelledby="sp-h" className="u-background-var-g100_padding-64px-0">
          <div className="wrap">
            <h2 className="h2 u-margin-bottom-40px" id="sp-h">
              Specialist work
            </h2>
            {" "}
            <div className="grid c3">
              {d.subServices.map((sub) => (
                <article className="card" key={sub.slug}>
                  <div className="ph r43">
                    <SiteImage src={resolveParityImg(sub.imageSrc, parityMode)} alt={sub.imageAlt} />
                  </div>
                  <p className="over">
                    {sub.group}
                  </p>
                  <h3 className="h4">
                    <Link href={sub.href}>
                      {sub.title}
                    </Link>
                  </h3>
                  <p className="sm">
                    {sub.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {" "}
      {d.process.length > 0 && (
        <section aria-labelledby="pr-h" className="u-padding-64px-0">
          <div className="wrap">
            <h2 className="h2" id="pr-h">
              {d.processHeading}
            </h2>
            <ol className="steps">
              {d.process.map((step, idx) => (
                <li className="step" key={idx}>
                  <p className="over">
                    {`Step ${idx + 1}`}
                  </p>
                  <h3 className="h4">
                    {step.title}
                  </h3>
                  <p className="sm">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {" "}
      {d.relatedProjects.length > 0 && (
        <section data-surface="subtle" aria-labelledby="rp-h" className="u-background-var-g100_padding-64px-0">
          <div className="wrap">
            <div className="intro">
              <div>
                <p className="over">
                  Projects
                </p>
                <h2 className="h2 u-margin-top-8px" id="rp-h">
                  {d.relatedProjectsHeading}
                </h2>
              </div>
              <Link className="arrow" href={d.relatedProjectsHref}>
                {"All projects "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 12h16m-6-6 6 6-6 6"></path>
                </svg>
              </Link>
            </div>
            {" "}
            <div className="grid c3">
              {d.relatedProjects.map((rp) => (
                <article className="card pcard" key={rp.slug}>
                  <div className="ph r43">
                    <SiteImage src={resolveParityImg(rp.imageSrc, parityMode)} alt={rp.imageAlt} />
                  </div>
                  <p className="over">
                    {rp.servicesText}
                  </p>
                  <h3 className="h4">
                    <Link href={`/projects/${rp.slug}`}>
                      {rp.title}
                    </Link>
                  </h3>
                  <p className="meta">
                    {rp.locationText}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {" "}
      {d.equipmentUsed.length > 0 && (
        <section className="eq spacious" data-surface="dark" aria-labelledby="eq-h">
          <div className="wrap">
            <h2 className="h2 u-margin-bottom-40px" id="eq-h">
              Machines on these jobs
            </h2>
            <div className="grid c3">
              {d.equipmentUsed.map((m) => (
                <article className="card" key={m.slug}>
                  <div className="ph r43">
                    <SiteImage src={resolveParityImg(m.imageSrc, parityMode)} alt={m.imageAlt} />
                  </div>
                  <p className="over">
                    {m.categoryLabel}
                  </p>
                  <h3 className="h4">
                    <Link href={`/equipment/${m.categorySlug}/${m.slug}`}>
                      {m.name}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {" "}
      {d.faqs.length > 0 && (
        <section aria-labelledby="fq-h" className="u-padding-64px-0">
          <div className="wrap">
            <h2 className="h2" id="fq-h">
              Questions we’re asked
            </h2>
            <div className="faq">
              {d.faqs.map((faq, idx) => (
                <details key={idx}>
                  <summary>
                    {faq.question}
                  </summary>
                  <p>
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      {" "}
      <section id="enquiry" data-surface="subtle" aria-labelledby="en-h" className="u-background-var-g100_padding-64px-0-80px">
        <div className="wrap fwrap">
          <div>
            <p className="over">
              {d.formOverline}
            </p>
            <h2 className="h2 u-margin-8px-0-16px" id="en-h">
              {d.formHeading}
            </h2>
            {" "}
            <p className="lead u-font-size-18px_line-height-26px_max-width-34em">
              {d.formIntro}
            </p>
            {" "}
            <form className="f" id="cf" method="post" action="/api/enquiry" encType="multipart/form-data" noValidate>
              <LiveFormNoscript
                parityMode={parityMode}
                phoneDisplay={d.phoneDisplay}
                phoneHref={`tel:${d.phoneE164}`}
                whatsappHref={d.whatsappUrl}
                email={d.email}
              />
              <div className="sum" id="sum" role="alert" tabIndex={-1} hidden>
                <h3 id="st"></h3>
                <ul id="sl"></ul>
              </div>
              {" "}
              <p className="help u-margin-0">
                * required
              </p>
              {" "}
              <input type="hidden" name="type" value={d.formType} />
              <input type="hidden" name="service" value={d.serviceSlug} />
              <input type="hidden" name="sourcePage" value={d.sourcePage} />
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
                  <input id="name" name="name" type="text" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="phone">
                    Phone number *
                  </label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" aria-describedby="phh" />
                  <p className="help" id="phh">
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
              <div>
                <label htmlFor="location">
                  Site location *
                </label>
                <input id="location" name="location" type="text" autoComplete="address-level2" aria-describedby="lch" />
                <p className="help" id="lch">
                  Town, area or road, e.g. Makutano, Meru.
                </p>
              </div>
              {" "}
              <div className="row2">
                <div>
                  <label htmlFor="budget">
                    Budget
                  </label>
                  <select id="budget" name="budgetBand">
                    <option value="">
                      Choose a range
                    </option>
                    <option>
                      Under KES 1 million
                    </option>
                    <option>
                      KES 1–5 million
                    </option>
                    <option>
                      KES 5–20 million
                    </option>
                    <option>
                      KES 20–50 million
                    </option>
                    <option>
                      Over KES 50 million
                    </option>
                    <option>
                      Not sure yet
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="timeline">
                    When do you want to start?
                  </label>
                  <select id="timeline" name="timeline">
                    <option value="">
                      Choose a time
                    </option>
                    <option>
                      As soon as possible
                    </option>
                    <option>
                      Within 3 months
                    </option>
                    <option>
                      3–6 months
                    </option>
                    <option>
                      Later than 6 months
                    </option>
                    <option>
                      Just pricing for now
                    </option>
                  </select>
                </div>
              </div>
              {" "}
              <div>
                <label htmlFor="message">
                  Tell us about the project *
                </label>
                <textarea id="message" name="message" maxLength={3000} aria-describedby="mh" />
                <p className="help" id="mh">
                  Size, what’s there now, and what you want at the end.
                </p>
              </div>
              {" "}
              <div className="fw">
                <label htmlFor="files">
                  Attach drawings, BoQ or photos (optional)
                </label>
                {" "}
                <div className="fp" id="fp">
                  <div className="fp-top">
                    <input className="sr" id="files" name="files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp" aria-describedby="fph" />
                    {" "}
                    <label className="btn outl fp-btn" htmlFor="files">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.6 8.6a2 2 0 0 1-2.8-2.8L15 7.5"></path>
                      </svg>
                      Choose files
                    </label>
                    {" "}
                    <p className="fp-hint" id="fph">
                      or drag and drop here. Up to 3 files, 10 MB each. PDF, JPG, PNG or WEBP.
                    </p>
                  </div>
                  {" "}
                  <ul className="fp-list" id="fl" aria-label="Attached files"></ul>
                  {" "}
                  <p className="sr" id="fstat" role="status" aria-live="polite"></p>
                </div>
              </div>
              {" "}
              <div className="chk">
                <input type="checkbox" id="consent" name="consent" />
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
                <button className="btn pri" type="submit" id="sb">
                  {d.ctaLabel}
                </button>
              </div>
            </form>
          </div>
          {" "}
          <aside className="qside" aria-labelledby="pt-h">
            <h2 className="h4" id="pt-h">
              Prefer to talk?
            </h2>
            <a className="btn sec" href={`tel:${d.phoneE164}`}>
              {`Call ${d.phoneDisplay}`}
            </a>
            <a className="btn outl" href={d.whatsappUrl} target="_blank" rel="noopener">
              WhatsApp us
            </a>
            <a className="em" href={`mailto:${d.email}`}>
              {d.email}
            </a>
          </aside>
        </div>
      </section>
    </main>
  )
}
