import React from 'react'
import type { Metadata } from 'next'
import { ServicesView, type ServicesGroupSection } from '@/components/pages/ServicesView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getPublishedServices, getSiteSettings } from '@/lib/payload'
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld'

export const metadata: Metadata = toNextMetadata(PARITY_META.services)

const GROUP_META: Array<{ id: string; groupName: string; lead: string; subtle?: boolean }> = [
  {
    id: 'roads-and-earthworks',
    groupName: 'Roads and earthworks',
    lead: 'Access, estate and feeder roads, paved compounds and the drainage that keeps them standing.',
  },
  {
    id: 'buildings-and-interiors',
    groupName: 'Buildings and interiors',
    lead: 'Homes, hospitality and commercial buildings, from foundations to fit-out.',
    subtle: true,
  },
  {
    id: 'planning-and-delivery',
    groupName: 'Planning and delivery',
    lead: 'Managing projects for clients, and the estimates and documents that come before a build.',
  },
]

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getPublishedServices(), getSiteSettings()])

  const topLevel = services.filter((s) => !s.parentSlug)
  const childrenByParent = new Map<string, typeof services>()
  for (const s of services) {
    if (s.parentSlug) {
      const list = childrenByParent.get(s.parentSlug) || []
      list.push(s)
      childrenByParent.set(s.parentSlug, list)
    }
  }

  const groups: ServicesGroupSection[] = GROUP_META.map((meta) => {
    const items = topLevel
      .filter((s) => s.group === meta.groupName)
      .map((s) => ({
        slug: s.slug,
        href: `/services/${s.slug}`,
        title: s.title,
        shortTitle: s.shortTitle || s.title,
        summary: s.summary,
        imageSrc: s.heroImage.url,
        imageAlt: s.heroImage.alt,
        scopeTitles: (s.scope || []).slice(0, 5).map((sc) => sc.title),
        childLinks: (childrenByParent.get(s.slug) || []).map((c) => ({
          href: `/services/${s.slug}/${c.slug}`,
          label: c.title,
        })),
      }))
    return {
      id: meta.id,
      heading: meta.groupName,
      lead: meta.lead,
      subtle: meta.subtle,
      items,
    }
  }).filter((g) => g.items.length > 0)

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [buildBreadcrumbJsonLd(breadcrumbs, '/services')],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesView
        data={{
          groups,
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
