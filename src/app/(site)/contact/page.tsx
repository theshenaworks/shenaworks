import React from 'react'
import type { Metadata } from 'next'
import { ContactView, type ContactSelectOption } from '@/components/pages/ContactView'
import { CONTACT_FIXTURE_PROPS } from '@/content/fixtures/contact'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import {
  getPublishedEquipmentCategories,
  getPublishedLocations,
  getPublishedMachines,
  getPublishedServices,
  getSiteSettings,
} from '@/lib/payload'

export const metadata: Metadata = toNextMetadata(PARITY_META.contact)

const ANY_CATEGORY_VALUE: Record<string, string> = {
  excavators: 'any-excavator',
  graders: 'any-grader',
  rollers: 'any-roller',
  bulldozers: 'any-bulldozer',
}

const DEFAULT_MACHINE_PRESETS: ContactSelectOption[] = [
  { value: 'any-excavator', label: 'Any excavator' },
  { value: 'any-grader', label: 'Any motor grader' },
  { value: 'any-roller', label: 'Any roller' },
  { value: 'any-bulldozer', label: 'Any bulldozer' },
]

export default async function ContactPage() {
  // D-09: Query Payload directly with no silent fallback to seed arrays on DB failure.
  const [settings, services, machines, categories, locations] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedMachines(),
    getPublishedEquipmentCategories(),
    getPublishedLocations(),
  ])

  const serviceOptions: ContactSelectOption[] = [
    ...services.map((s) => ({ value: s.slug, label: s.title })),
    { value: 'not-sure', label: 'Not sure yet' },
  ]

  // AUD-06: Always include generic category hire presets so visitors can enquire even while fleet items are draft.
  const equipmentOptions: ContactSelectOption[] =
    categories.length > 0 || machines.length > 0
      ? [
          ...categories.map((c) => {
            const singular = c.singular.toLowerCase().includes('grader')
              ? 'motor grader'
              : c.singular.toLowerCase().replace(/^an?\s+/i, '')
            return {
              value: ANY_CATEGORY_VALUE[c.slug] || `any-${c.slug}`,
              label: `Any ${singular}`,
            }
          }),
          ...machines.map((m) => ({ value: m.slug, label: m.name })),
        ]
      : DEFAULT_MACHINE_PRESETS

  const offices = locations.map((loc) => ({
    name: loc.town,
    description: loc.slug === 'meru' ? 'Headquarters and plant yard' : 'Branch office',
  }))

  const phoneDisplay = settings.contact.phoneDisplay
  const phoneE164 = settings.contact.phoneE164
  const whatsappNumber = settings.contact.whatsappNumber
  const email = settings.contact.email

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: 'https://www.shenaworksltd.com/contact',
    mainEntity: {
      '@type': 'Organization',
      name: settings.company.legalName,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: phoneE164,
        contactType: 'sales',
        areaServed: 'KE',
        availableLanguage: ['en', 'sw'],
      },
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactView
        overline={CONTACT_FIXTURE_PROPS.overline}
        heading={CONTACT_FIXTURE_PROPS.heading}
        lead={CONTACT_FIXTURE_PROPS.lead}
        services={serviceOptions}
        equipmentOptions={equipmentOptions}
        phoneDisplay={phoneDisplay}
        phoneHref={`tel:${phoneE164}`}
        whatsappHref={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hello Shena Works, I'd like to request a quote.",
        )}`}
        email={email}
        offices={offices}
      />
    </>
  )
}
