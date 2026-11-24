import React from 'react'
import Link from 'next/link'
import { SiteImage } from '@/components/site/SiteImage'
import { resolveParityImg } from '@/lib/parityImages'
import { ArticleBehaviors } from './PageBehaviors'

export interface ArticleViewProps {
  breadcrumbLabel: string
  categoryName: string
  title: string
  metaLine: string
  coverImage: { src: string; alt: string; caption?: string }
  sections: Array<{ heading: string; paragraphs: string[] }>
  shareUrl: string
  author: { name: string; role: string }
  relatedService?: {
    imageSrc: string
    imageAlt: string
    title: string
    summary: string
    ctaLabel: string
    ctaHref: string
  } | null
  relatedPosts: Array<{
    href: string
    imageSrc: string
    categoryName: string
    title: string
    excerpt: string
  }>
}

export const ARTICLE_FIXTURE_PROPS: ArticleViewProps = {
  breadcrumbLabel: 'Murram, cabro or tarmac',
  categoryName: 'Roads and paving',
  title: 'Murram, cabro or tarmac: choosing the right surface for an access road',
  metaLine: 'By Newton Muthee · Draft · 2 min read',
  coverImage: {
    src: '/parity/img/12267902.jpg',
    alt: 'A grader levelling a murram road',
    caption: 'A grader levelling a murram road. Stock photo: replace with a Shena job photo.',
  },
  sections: [
    {
      heading: 'Match the surface to the slope, the traffic and the rain',
      paragraphs: [
        'Choosing between murram, cabro and tarmac depends on gradient, traffic and budget. There is no single right answer, which is why we inspect the site first and, if you want to compare, price more than one option.',
      ],
    },
    {
      heading: 'When graded murram is enough',
      paragraphs: [
        'Well-compacted murram with proper side drains and culverts works well for farm and rural access roads on moderate slopes. The words that matter are compacted and drained: murram that is only spread, not compacted, will not hold up under rain and traffic.',
      ],
    },
    {
      heading: 'Where cabro beats murram',
      paragraphs: [
        'Steep sections, commercial yards, lounges and estate roads carry less maintenance over time when they are paved with 60 mm or 80 mm cabro blocks, or with tarmac.',
        'Use 60 mm blocks for domestic driveways, footpaths and car parking. Use 80 mm heavy-duty interlocking blocks over a compacted crusher-run or stabilised sub-base where delivery trucks, tankers or buses will turn and park.',
      ],
    },
    {
      heading: 'When tarmac or surface dressing pays back',
      paragraphs: [
        'Tarmac suits urban and feeder roads: a prime coat, a tack coat and an asphalt concrete wearing course, or surface dressing with chippings and bitumen. A good surface needs a layer build-up beneath it that matches the traffic it will carry.',
      ],
    },
    {
      heading: 'Drainage matters more than the top layer',
      paragraphs: [
        'Water is what destroys roads in Meru and central Kenya. Without side drains, mitre drains and culverts sized for heavy rain, runoff cuts channels through murram and washes out the bedding under cabro or tarmac. Whichever surface you choose, check where storm water enters and leaves the road before you check anything else.',
        'If you are comparing options for your own access road, send us the location, the approximate length and what the road needs to carry. We will tell you what we would build and why.',
      ],
    },
  ],
  shareUrl: 'https://www.shenaworksltd.com/insights/murram-gravel-cabro-or-tarmac-access-road',
  author: {
    name: 'Newton Muthee',
    role: 'Managing Director, Shena Works',
  },
  relatedService: {
    imageSrc: '/parity/img/12267902.jpg',
    imageAlt: 'A grader levelling a murram road',
    title: 'Road construction and earthworks',
    summary:
      'Grading, murram gravelling, cabro block paving, concrete drains, culverts and tarmac surfacing for access roads and commercial compounds.',
    ctaLabel: 'Request a road quote',
    ctaHref: '/contact?type=project&service=road-construction-and-earthworks',
  },
  relatedPosts: [
    {
      href: '/insights/cabro-paving-cost-kenya',
      imageSrc: '/parity/img/33566707.jpg',
      categoryName: 'Roads and paving',
      title: 'Cabro paving in Kenya: what actually drives the cost per square metre',
      excerpt:
        'Why two quotes per square metre can differ by 40%: excavation, sub-base, compaction, blocks and drainage.',
    },
    {
      href: '/insights/why-roads-fail-without-drainage',
      imageSrc: '/parity/img/8809466.jpg',
      categoryName: 'Roads and paving',
      title: 'Why Kenyan roads fail without drainage: side drains, mitre drains and culverts explained',
      excerpt:
        'How water weakens the subgrade, and how camber, side drains, mitre drains and culverts keep a road standing.',
    },
    {
      href: '/insights/what-a-motor-grader-does-on-a-road-job',
      imageSrc: '/parity/img/8809464.jpg',
      categoryName: 'Equipment',
      title: 'What a motor grader actually does on a road job (and why a tractor blade isn’t the same)',
      excerpt:
        'Blade articulation, formation, cross-fall and V-drains: what a grader does that a tractor blade cannot.',
    },
  ],
}

export function ArticleView({
  parityMode = false,
  data = ARTICLE_FIXTURE_PROPS,
}: {
  parityMode?: boolean
  data?: ArticleViewProps
}) {
  const waInitialHref = `https://wa.me/?text=${encodeURIComponent(`${data.title} ${data.shareUrl}`)}`
  const liInitialHref = `https://www.linkedin.com/sharing/share-offsite/?url=${data.shareUrl}`

  return (
    <main id="main">
      <ArticleBehaviors />
      <div className="ph-head art-h">
        <div className="wrap">
          <nav className="crumbs dk u-margin-bottom-16px" aria-label="Breadcrumb">
            <Link href="/">
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <Link href="/insights">
              Insights
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span aria-current="page">
              {data.breadcrumbLabel}
            </span>
          </nav>
          {" "}
          <p className="over">
            {data.categoryName}
          </p>
          {" "}
          <h1 className="h1">
            {data.title}
          </h1>
          {" "}
          <p className="meta">
            {data.metaLine}
          </p>
        </div>
      </div>
      {" "}
      <div className="wrap">
        <figure className="cover">
          <div className="ph">
            <SiteImage src={resolveParityImg(data.coverImage.src, parityMode)} alt={data.coverImage.alt} priority />
          </div>
          {data.coverImage.caption ? (
            <figcaption>
              {data.coverImage.caption}
            </figcaption>
          ) : null}
        </figure>
      </div>
      {" "}
      <article className="art">
        <div className="wrap">
          <div className="body">
            {data.sections.map((sec, sIdx) => (
              <React.Fragment key={`${sec.heading}-${sIdx}`}>
                {sIdx > 0 ? " " : null}
                <h2>
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <React.Fragment key={pIdx}>
                    {" "}
                    <p>
                      {p}
                    </p>
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </div>
          {" "}
          <div className="share" id="share">
            <p className="xs">
              Share
            </p>
            {" "}
            <a id="wa" href={waInitialHref} target="_blank" rel="noopener">
              WhatsApp
            </a>
            {" "}
            <a id="li" href={liInitialHref} target="_blank" rel="noopener">
              LinkedIn
            </a>
            {" "}
            <button type="button" id="cp">
              Copy link
            </button>
            <span className="st" id="cs" role="status" aria-live="polite"></span>
          </div>
          {" "}
          <aside className="acard" aria-label="Author">
            <div className="ph grey" data-note=""></div>
            <div>
              <b>
                {data.author.name}
              </b>
              <span>
                {data.author.role}
              </span>
            </div>
          </aside>
        </div>
      </article>
      {" "}
      {data.relatedService ? (
        <section className="fsec" aria-label="Related service">
          <div className="split">
            <div className="ph">
              <SiteImage src={resolveParityImg(data.relatedService.imageSrc, parityMode)} alt={data.relatedService.imageAlt} />
            </div>
            <div className="panel" data-surface="dark">
              <p className="over">
                Need this done?
              </p>
              <h2 className="h3">
                {data.relatedService.title}
              </h2>
              <p>
                {data.relatedService.summary}
              </p>
              <Link className="btn out" href={data.relatedService.ctaHref}>
                {data.relatedService.ctaLabel}
              </Link>
            </div>
          </div>
        </section>
      ) : null}
      {" "}
      {data.relatedPosts.length > 0 ? (
        <section className="rel rel-end" aria-labelledby="rl-h">
          <div className="wrap">
            <h2 className="h2 u-margin-bottom-40px" id="rl-h">
              More from Insights
            </h2>
            <div className="pgrid">
              {data.relatedPosts.map((rp) => (
                <article className="pc" key={rp.href}>
                  <div className="ph r169">
                    <SiteImage src={resolveParityImg(rp.imageSrc, parityMode)} alt="" />
                  </div>
                  <p className="over">
                    {rp.categoryName}
                  </p>
                  <h3 className="h4">
                    <Link href={rp.href}>
                      {rp.title}
                    </Link>
                  </h3>
                  <p className="sm">
                    {rp.excerpt}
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
