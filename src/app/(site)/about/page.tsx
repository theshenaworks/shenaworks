import React from 'react'
import type { Metadata } from 'next'
import { AboutView } from '@/components/pages/AboutView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getPublishedCredentials, getSiteSettings } from '@/lib/payload'
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from '@/lib/seo/jsonld'

export const metadata: Metadata = toNextMetadata(PARITY_META.about)

export default async function AboutPage() {
  const [settings, credentials] = await Promise.all([
    getSiteSettings(),
    getPublishedCredentials(),
  ])

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationJsonLd(settings),
      buildBreadcrumbJsonLd(breadcrumbs, '/about'),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutView
        hasCredentials={credentials.length > 0}
        phoneDisplay={settings.contact.phoneDisplay}
        phoneHref={`tel:${settings.contact.phoneE164.replace(/[\s-]/g, '')}`}
        whatsappHref={`https://wa.me/${settings.contact.whatsappNumber}?text=${encodeURIComponent(
          'Hello Shena Works, I found you on your website and would like to talk about a project.',
        )}`}
      />
    </>
  )
}
