import React from 'react'
import type { Metadata } from 'next'
import {
  HomeView,
  type HomeEquipmentItem,
  type HomeInsightCard,
  type HomeLocationItem,
  type HomeProjectItem,
  type HomeServiceItem,
  type HomeViewProps,
} from '@/components/pages/HomeView'
import { HOME_FIXTURE_PROPS } from '@/content/fixtures/home'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import {
  getHomePage,
  getSiteSettings,
  getPublishedServices,
  getFeaturedProjects,
  getFeaturedMachines,
  getPublishedPosts,
  getPublishedLocations,
} from '@/lib/payload'
import { MEDIA_PATHS } from '@/lib/media'
import type { ProjectRecord } from '@/types/content'

export const metadata: Metadata = toNextMetadata(PARITY_META.home)

const SERVICE_TITLES_BY_SLUG: Record<string, string> = {
  'road-construction-and-earthworks': 'Road construction',
  'cabro-paving': 'Cabro paving',
  'general-construction': 'General construction',
  'interior-design': 'Interior design',
  'project-management': 'Project management',
}

const EQUIP_CAT_NAMES: Record<string, string> = {
  excavators: 'Excavators',
  graders: 'Motor graders',
  rollers: 'Rollers and compactors',
  bulldozers: 'Bulldozers',
}

const POST_CAT_NAMES: Record<string, string> = {
  'roads-and-paving': 'Roads and paving',
  equipment: 'Equipment',
  building: 'Building',
  'planning-and-costs': 'Planning and costs',
}

function mapProjectTags(project: ProjectRecord): string {
  const tags = new Set<string>()
  const clientType = project.clientType.toLowerCase()
  if (clientType.includes('hospitality')) tags.add('hosp')
  if (clientType.includes('road')) tags.add('roads')
  for (const slug of project.serviceSlugs) {
    if (slug.includes('road') || slug.includes('cabro')) tags.add('roads')
    if (slug.includes('construction') || slug.includes('project-management')) tags.add('build')
    if (slug.includes('interior')) tags.add('int')
  }
  return Array.from(tags).join(' ') || 'build'
}

export default async function HomePage() {
  // D-09: Read directly from Payload Local API with no silent fallback to seed/fixture arrays.
  const [home, settings, services, projects, machines, posts, locations] = await Promise.all([
    getHomePage(),
    getSiteSettings(),
    getPublishedServices(),
    getFeaturedProjects(),
    getFeaturedMachines(),
    getPublishedPosts(),
    getPublishedLocations(),
  ])

  const mappedServices: HomeServiceItem[] = services.slice(0, 5).map((s) => ({
    category: s.group,
    title: s.title,
    href: s.parentSlug ? `/services/${s.parentSlug}/${s.slug}` : `/services/${s.slug}`,
    summary: s.summary,
    imageSrc: s.heroImage.url,
    imageAlt: s.heroImage.alt,
  }))

  const mappedProjects: HomeProjectItem[] = projects.slice(0, 6).map((p) => ({
    tags: mapProjectTags(p),
    category:
      p.serviceSlugs
        .map((slug) => SERVICE_TITLES_BY_SLUG[slug] || slug)
        .slice(0, 2)
        .join(', ') || 'Construction',
    title: p.title,
    href: `/projects/${p.slug}`,
    location: p.location.town ? `${p.location.town}, KE` : `${p.location.county}, KE`,
    imageSrc: p.heroImage.url,
    imageAlt: p.heroImage.alt,
  }))

  // SITE-PLAN 5.10 & 8 / D-08: Hide equipment teaser when 0 machines are published.
  const mappedMachines: HomeEquipmentItem[] = machines.slice(0, 3).map((m) => ({
    category: EQUIP_CAT_NAMES[m.categorySlug] || 'Equipment',
    title: m.name,
    href: `/equipment/${m.categorySlug}/${m.slug}`,
    summary: m.capacity || m.uses[0]?.description || '',
    imageSrc: m.heroImage.url,
    imageAlt: m.heroImage.alt,
  }))

  // SITE-PLAN 8: InsightsRow renders only when >= 3 published posts exist.
  let insightsSection: HomeViewProps['insightsSection'] = null
  if (posts.length >= 3) {
    const articleCards: HomeInsightCard[] = posts.slice(0, 5).map((post) => ({
      kind: 'article',
      category: POST_CAT_NAMES[post.categorySlug] || 'Insights',
      title: post.title,
      href: `/insights/${post.slug}`,
      excerpt: post.excerpt,
      imageSrc: post.coverImage.url,
      imageAlt: '',
    }))
    const promoCard: HomeInsightCard = {
      kind: 'promo',
      heading: 'Planning a road or building job?',
      body: 'Tell us the location and what you need. We’ll tell you what we would build and what it involves.',
      ctaLabel: 'Request a quote',
      ctaHref: '/contact?type=project',
    }
    const cards =
      articleCards.length >= 2
        ? [...articleCards.slice(0, 2), promoCard, ...articleCards.slice(2)]
        : [...articleCards, promoCard]
    insightsSection = {
      heading: 'Recent Insights',
      allLabel: 'All Insights',
      allHref: '/insights',
      cards,
    }
  }

  // SITE-PLAN 8: Only published locations render.
  const mappedLocations: HomeLocationItem[] = locations.slice(0, 2).map((loc) => ({
    overline: loc.slug === 'meru' ? 'Headquarters and plant yard' : 'Branch office',
    title: loc.town,
    body: loc.heroLead || loc.intro[0] || '',
    linkLabel: `${loc.town} contractors`,
    href: `/locations/${loc.slug}`,
  }))

  // SITE-PLAN 5.11 & 8: Only verified WhyShena points render; block hides if 0 verified points.
  const verifiedWhyPoints = (home.whyShena?.points || [])
    .filter((pt) => pt.verified)
    .map((pt) => ({
      number: pt.number,
      title: pt.title,
      body: pt.description,
    }))

  const phoneDisplay = settings.contact.phoneDisplay
  const phoneE164 = settings.contact.phoneE164
  const whatsappNumber = settings.contact.whatsappNumber

  const viewProps: HomeViewProps = {
    ...HOME_FIXTURE_PROPS,
    hero: {
      ...HOME_FIXTURE_PROPS.hero,
      imageSrc: home.heroImage.url || MEDIA_PATHS.heroRoads,
      imageAlt: home.heroImage.alt || HOME_FIXTURE_PROPS.hero.imageAlt,
    },
    statement: null,
    servicesSection: {
      ...HOME_FIXTURE_PROPS.servicesSection,
      items: mappedServices,
    },
    projectsSection: {
      ...HOME_FIXTURE_PROPS.projectsSection,
      items: mappedProjects,
    },
    equipmentSection:
      mappedMachines.length > 0 && HOME_FIXTURE_PROPS.equipmentSection
        ? {
            ...HOME_FIXTURE_PROPS.equipmentSection,
            items: mappedMachines,
          }
        : null,
    whySection:
      verifiedWhyPoints.length > 0 && HOME_FIXTURE_PROPS.whySection
        ? {
            ...HOME_FIXTURE_PROPS.whySection,
            imageSrc: home.whyShena.image.url || MEDIA_PATHS.whyCrew,
            imageAlt: home.whyShena.image.alt || HOME_FIXTURE_PROPS.whySection.imageAlt,
            overline: home.whyShena.overline || HOME_FIXTURE_PROPS.whySection.overline,
            heading: home.whyShena.heading || HOME_FIXTURE_PROPS.whySection.heading,
            items: verifiedWhyPoints,
          }
        : null,
    insightsSection,
    locationsSection: {
      ...HOME_FIXTURE_PROPS.locationsSection,
      items: mappedLocations,
    },
    ctaSection: {
      ...HOME_FIXTURE_PROPS.ctaSection,
      imageSrc: settings.ctaImage.url || MEDIA_PATHS.ctaSite,
      imageAlt: settings.ctaImage.alt || HOME_FIXTURE_PROPS.ctaSection.imageAlt,
      phoneDisplay,
      phoneHref: `tel:${phoneE164}`,
      whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hello Shena Works, I found you on your website and would like to talk about a project.',
      )}`,
    },
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'GeneralContractor'],
        name: settings.company.legalName,
        url: 'https://www.shenaworksltd.com/',
        telephone: phoneE164,
        email: settings.contact.email,
        areaServed: ['Meru County', 'Mount Kenya', 'Kenya'],
      },
      {
        '@type': 'WebSite',
        name: settings.company.tradingName,
        url: 'https://www.shenaworksltd.com/',
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeView {...viewProps} />
    </>
  )
}
