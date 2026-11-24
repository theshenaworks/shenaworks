import React from 'react'
import type { Metadata } from 'next'
import { ProjectsView } from '@/components/pages/ProjectsView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getPublishedProjects, getPublishedServices, getSiteSettings } from '@/lib/payload'
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld'

export const metadata: Metadata = toNextMetadata(PARITY_META.projects)

function toArray(val?: string | string[]): string[] {
  if (!val) return []
  return Array.isArray(val) ? val.filter(Boolean) : [val].filter(Boolean)
}

function mapSectorTags(clientType: string): string {
  const lower = clientType.toLowerCase()
  const tags: string[] = []
  if (lower.includes('commercial')) tags.push('commercial')
  if (lower.includes('hospitality')) tags.push('hospitality')
  if (lower.includes('residential')) tags.push('residential')
  return tags.join(' ')
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{
    location?: string | string[]
    sector?: string | string[]
    service?: string | string[]
    year?: string | string[]
  }>
}) {
  const [projects, services, settings, params] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    getSiteSettings(),
    searchParams || Promise.resolve({} as Record<string, string | string[] | undefined>),
  ])

  const locationFilter = toArray(params.location)[0] || ''
  const sectorFilters = toArray(params.sector)
  const serviceFilters = toArray(params.service)
  const yearFilter = toArray(params.year)[0] || ''

  const locations = Array.from(
    new Set(projects.map((p) => p.location.county).filter(Boolean)),
  )

  const cards = projects.map((p) => {
    const sectorTags = mapSectorTags(p.clientType)
    const sectorList = sectorTags.split(' ').filter(Boolean)
    const matchesLocation =
      !locationFilter || p.location.county.toLowerCase() === locationFilter.toLowerCase()
    const matchesSector =
      sectorFilters.length === 0 || sectorFilters.some((s) => sectorList.includes(s))
    const matchesService =
      serviceFilters.length === 0 || serviceFilters.some((s) => p.serviceSlugs.includes(s))
    const matchesYear = !yearFilter || (p.year || '').includes(yearFilter)

    return {
      slug: p.slug,
      title: p.title,
      imageSrc: p.heroImage.url,
      imageAlt: p.heroImage.alt,
      clientType: p.clientType,
      locationLabel: p.location.town ? `${p.location.town}, KE` : `${p.location.county}, KE`,
      county: p.location.county,
      year: p.year || '',
      serviceSlugs: p.serviceSlugs,
      sectorTags,
      hiddenInitial: !(matchesLocation && matchesSector && matchesService && matchesYear),
    }
  })

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Projects' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [buildBreadcrumbJsonLd(breadcrumbs, '/projects')],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectsView
        data={{
          projects: cards,
          services: services.map((s) => ({ slug: s.slug, title: s.title })),
          locations,
          initialFilters: {
            location: locationFilter,
            sectors: sectorFilters,
            services: serviceFilters,
          },
          cta: {
            imageSrc: settings.ctaImage.url,
            imageAlt: settings.ctaImage.alt,
            phoneDisplay: settings.contact.phoneDisplay,
            phoneHref: `tel:${settings.contact.phoneE164.replace(/[\s-]/g, '')}`,
            whatsappHref: `https://wa.me/${settings.contact.whatsappNumber}?text=${encodeURIComponent(
              'Hello Shena Works, I found you on your website and would like to talk about a project.',
            )}`,
          },
        }}
      />
    </>
  )
}
