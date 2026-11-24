import React from 'react'
import type { Metadata } from 'next'
import { EquipmentView } from '@/components/pages/EquipmentView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import {
  getEquipmentIndex,
  getPublishedEquipmentCategories,
  getPublishedMachines,
  getSiteSettings,
} from '@/lib/payload'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo/jsonld'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export const metadata: Metadata = toNextMetadata(PARITY_META.equipment)

const DEFAULT_PRESET_OPTIONS = [
  'Any excavator',
  'Any motor grader',
  'Any roller',
  'Any bulldozer',
]

export default async function EquipmentPage() {
  const [indexData, categories, machines, settings] = await Promise.all([
    getEquipmentIndex(),
    getPublishedEquipmentCategories(),
    getPublishedMachines(),
    getSiteSettings(),
  ])

  const categorySections = categories.map((cat) => ({
    slug: cat.slug,
    name: cat.name,
    singular: cat.singular.charAt(0).toUpperCase() + cat.singular.slice(1),
    summary: cat.summary,
    machines: machines
      .filter((m) => m.categorySlug === cat.slug)
      .map((m) => ({
        slug: m.slug,
        categorySlug: m.categorySlug,
        name: m.name,
        meta: m.capacity || m.uses[0]?.description || `${m.make} ${m.model}`,
        imageSrc: m.heroImage.url,
        imageAlt: m.heroImage.alt,
        availabilityLabel: m.availability === 'available' ? 'Available' : 'On hire, ask for dates',
      })),
  }))

  const equipmentOptions = Array.from(
    new Set([...DEFAULT_PRESET_OPTIONS, ...machines.map((m) => m.name)]),
  )

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Equipment' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(breadcrumbs, '/equipment'),
      ...(indexData.faqs.length > 0 ? [buildFaqJsonLd(indexData.faqs)] : []),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EquipmentView
        data={{
          hireTerms: indexData.hireTerms,
          categories: categorySections,
          faqs: indexData.faqs,
          equipmentOptions,
          whatsappHref: buildWhatsAppUrl({ type: 'equipment' }),
          phoneDisplay: settings.contact.phoneDisplay,
          phoneHref: `tel:${settings.contact.phoneE164.replace(/[\s-]/g, '')}`,
          email: settings.contact.email,
        }}
      />
    </>
  )
}
