import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CredentialsView } from '@/components/pages/CredentialsView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getPublishedCredentials, getPublishedServices, getSiteSettings } from '@/lib/payload'
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld'

export const metadata: Metadata = toNextMetadata(PARITY_META.credentials)

export default async function CredentialsPage() {
  const credentials = await getPublishedCredentials()

  // SITE-PLAN.md §8: Hold back /about/credentials-and-safety until >= 1 verified credential passes the gate.
  if (credentials.length === 0) {
    notFound()
  }

  const [settings, services] = await Promise.all([getSiteSettings(), getPublishedServices()])

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Credentials and safety' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [buildBreadcrumbJsonLd(breadcrumbs, '/about/credentials-and-safety')],
  }

  const phoneDisplay = settings.contact.phoneDisplay
  const phoneE164 = settings.contact.phoneE164.replace(/[\s-]/g, '')
  const whatsappNumber = settings.contact.whatsappNumber

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CredentialsView
        data={{
          legalName: settings.company.legalName,
          regNumber: settings.company.regNumber,
          incorporationDate: settings.company.incorporationDate,
          credentials: credentials.map((c) => ({
            id: c.id,
            name: c.name,
            issuer: c.issuer,
            number: c.number,
            category: c.category,
            validUntil: c.validUntil,
            certificateFileUrl: c.certificateFileUrl,
          })),
          services: services.map((s) => ({ slug: s.slug, title: s.title })),
          phoneDisplay,
          phoneHref: `tel:${phoneE164}`,
          whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            'Hello Shena Works, I would like to request company credentials for a tender.',
          )}`,
          email: settings.contact.email,
        }}
      />
    </>
  )
}
