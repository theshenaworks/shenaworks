import { SiteImage } from '@/components/site/SiteImage'
import Link from 'next/link'
/* eslint-disable @next/next/no-img-element */
import { resolveParityImg } from '@/lib/parityImages'
import { HireFormBehaviors } from './PageBehaviors'
import { LiveFormNoscript, LiveFormTurnstile } from '@/components/site/LiveFormProtections'

export interface EquipmentCategoryViewProps {
  breadcrumbLabel: string
  overline: string
  heroHeadline: string
  heroLead: string
  heroImage: {
    src: string
    alt: string
  }
  whatsappUrl: string
  hireTerms: {
    term: string
    value: string
  }[]
  intro: string[]
  machinesHeadingSr: string
  machines: {
    slug: string
    categorySlug: string
    imageSrc: string
    imageAlt: string
    overline: string
    name: string
    meta: string
    availabilityLabel: string
  }[]
  usesHeading: string
  uses: {
    title: string
    description: string
  }[]
  relatedProjectsHeading: string
  relatedProjects: {
    slug: string
    imageSrc: string
    imageAlt: string
    servicesText: string
    title: string
    locationText: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
  enquiryHeading: string
  sourcePage: string
  defaultEquipment: string
  equipmentOptions: string[]
}

export const DEFAULT_EQUIPMENT_SELECT_OPTIONS: string[] = [
  'Any excavator',
  'Any motor grader',
  'Any roller',
  'Any bulldozer',
  'Crawler excavator',
  'Motor grader',
  'Single-drum vibratory roller',
  'Crawler bulldozer',
]

export const EQUIPMENT_CATEGORY_FIXTURE_PROPS: EquipmentCategoryViewProps = {
  breadcrumbLabel: 'Excavators',
  overline: 'Equipment hire',
  heroHeadline: 'Excavator hire in Meru and across Kenya',
  heroLead:
    'Crawler and wheeled excavators with experienced operators for bulk excavation, foundation trenching, culvert installation, quarry loading, dam desilting and demolition.',
  heroImage: {
    src: '/parity/img/25559747.jpg',
    alt: 'Crawler excavator digging on site',
  },
  whatsappUrl:
    'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20would%20like%20to%20hire%20an%20excavator.',
  hireTerms: [
    { term: 'Operator', value: 'Included with every machine' },
    { term: 'Fuel', value: 'Dry or wet rate, stated on your quote' },
    { term: 'Transport', value: 'Low-loader delivery quoted by distance' },
    {
      term: 'Service area',
      value: 'Meru County and surrounding counties; further by arrangement',
    },
    { term: 'Rates', value: 'Quoted per job' },
  ],
  intro: [
    'An excavator is usually the first machine on a site, and the one that sets the pace for everything after it. We hire ours with our own operator, who knows the machine and checks it before each shift.',
    'Before you hire, tell us what you are digging and where: the depth and length of the trench or the volume to move, the type of ground, and how a low-loader can reach the site. That lets us confirm the right machine and price the job.',
  ],
  machinesHeadingSr: 'Excavators for hire',
  machines: [
    {
      slug: 'crawler-excavator',
      categorySlug: 'excavators',
      imageSrc: '/parity/img/25559747.jpg',
      imageAlt: 'Crawler excavator digging on site',
      overline: 'Excavator',
      name: 'Crawler excavator',
      meta: 'Bulk excavation, culvert trenches, dam digging, quarry loading, demolition',
      availabilityLabel: 'Available',
    },
  ],
  usesHeading: 'What excavators do on site',
  uses: [
    {
      title: 'Foundation and basement excavation',
      description: 'Digging pad bases, strip trenches and deep basements cleanly to level.',
    },
    {
      title: 'Road drainage and culvert trenches',
      description: 'Excavating side-drain channels, culvert crossings and soak pits.',
    },
    {
      title: 'Dam digging and water pans',
      description: 'Excavating and shaping farm dams, reservoirs and water pans.',
    },
    {
      title: 'Quarry and tipper loading',
      description: 'High-output loading of murram, ballast, hardcore and spoil into tippers.',
    },
    {
      title: 'Bush clearing and stump removal',
      description: 'Uprooting trees, boulders and old foundations before construction.',
    },
  ],
  relatedProjectsHeading: 'Projects that used our excavators',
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
  faqs: [
    {
      question: 'Do your machines come with an operator?',
      answer:
        'Yes. Every excavator, grader, roller and bulldozer is hired with our own trained, experienced operator who knows the machine and conducts daily pre-shift checks. We do not hire out bare machines without our operators.',
    },
    {
      question: 'Is fuel included in the hire rate (wet vs dry rate)?',
      answer:
        'We can quote either a dry rate (machine and operator, where you supply clean diesel on site) or a wet rate (inclusive of fuel) depending on how your project is set up. Our quotation states clearly which basis is priced.',
    },
    {
      question: 'How does the machine get to my site?',
      answer:
        'We arrange low-loader transport from our yard to your site and back. Mobilisation and demobilisation are itemised separately on your quote based on the distance and road access.',
    },
    {
      question: 'What is the minimum hire period?',
      answer:
        'We confirm the minimum hire period on your quote. For multi-week road or site works we offer discounted weekly or monthly terms.',
    },
    {
      question: 'What happens if a machine has a mechanical issue during hire?',
      answer:
        'Our mechanics maintain our fleet directly. Logged working hours exclude any mechanical downtime on our side, and we dispatch our service team promptly to keep your job moving.',
    },
  ],
  enquiryHeading: 'Hire an excavator',
  sourcePage: '/equipment/excavators',
  defaultEquipment: 'Any excavator',
  equipmentOptions: DEFAULT_EQUIPMENT_SELECT_OPTIONS,
}

// GENERATED by scripts/parity/html-to-tsx.mjs from equipment-excavators.html.
export function EquipmentCategoryView({
  parityMode = false,
  data,
}: {
  parityMode?: boolean
  data?: EquipmentCategoryViewProps
}) {
  const d = data ?? EQUIPMENT_CATEGORY_FIXTURE_PROPS

  return (
    <main id="main">
      <HireFormBehaviors />
      <section className="hero page u-padding-0" data-surface="photo">
        <div className="ph">
          <SiteImage src={resolveParityImg(d.heroImage.src, parityMode)} alt={d.heroImage.alt} priority />
        </div>
        {" "}
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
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
            <span aria-current="page">
              {d.breadcrumbLabel}
            </span>
          </nav>
          {" "}
          <p className="over">
            {d.overline}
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
              Request hire
            </a>
            <a className="btn out" href={d.whatsappUrl} target="_blank" rel="noopener">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
      {" "}
      {d.hireTerms.length > 0 && (
        <section className="u-padding-48px-0-32px">
          <div className="wrap">
            <h2 className="sr">
              Hire terms
            </h2>
            <dl className="kf">
              {d.hireTerms.map((term, idx) => (
                <div key={idx}>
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
      {d.machines.length > 0 && (
        <section aria-labelledby="mg-h" className="u-padding-0-0-64px">
          <div className="wrap">
            <h2 className="sr" id="mg-h">
              {d.machinesHeadingSr}
            </h2>
            {" "}
            <div className="grid c3">
              {d.machines.map((m) => (
                <article className="card mc" key={m.slug}>
                  <div className="ph r43">
                    <SiteImage src={resolveParityImg(m.imageSrc, parityMode)} alt={m.imageAlt} />
                  </div>
                  <p className="over">
                    {m.overline}
                  </p>
                  <h3 className="h4">
                    <Link href={`/equipment/${m.categorySlug}/${m.slug}`}>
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
      )}
      {" "}
      {d.uses.length > 0 && (
        <section data-surface="subtle" aria-labelledby="us-h" className="u-background-var-g100_padding-64px-0">
          <div className="wrap">
            <h2 className="h2" id="us-h">
              {d.usesHeading}
            </h2>
            <ul className="scope">
              {d.uses.map((u, idx) => (
                <li key={idx}>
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
      )}
      {" "}
      {d.relatedProjects.length > 0 && (
        <section aria-labelledby="rp-h" className="u-padding-64px-0">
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
              <Link className="arrow" href="/projects">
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
      {d.faqs.length > 0 && (
        <section aria-labelledby="fq-h" className="u-padding-0-0-64px">
          <div className="wrap">
            <h2 className="h2" id="fq-h">
              Hire questions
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
      <section id="enquiry" aria-labelledby="en-h" className="u-background-var-g100_padding-64px-0-80px">
        <div className="wrap">
          <p className="over">
            Request hire
          </p>
          <h2 className="h2 u-margin-8px-0-16px" id="en-h">
            {d.enquiryHeading}
          </h2>
          {" "}
          <p className="lead u-font-size-18px_line-height-26px_max-width-34em">
            Tell us the machine, dates and site. We’ll confirm availability and price.
          </p>
          {" "}
          <form className="form f" id="hf" method="post" action="/api/enquiry" noValidate>
            <LiveFormNoscript parityMode={parityMode} whatsappHref={d.whatsappUrl} />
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
                <select id="equipment" name="equipment" required defaultValue={d.defaultEquipment}>
                  <option value="">
                    Choose a machine or type
                  </option>
                  {d.equipmentOptions.map((opt) => (
                    <option key={opt}>
                      {opt}
                    </option>
                  ))}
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
    </main>
  )
}
