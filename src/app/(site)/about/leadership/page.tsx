import React from 'react'
import type { Metadata } from 'next'
import { LeadershipView } from '@/components/pages/LeadershipView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getSiteSettings, getTeamMember } from '@/lib/payload'
import { buildBreadcrumbJsonLd, ORG_ID, SITE_URL } from '@/lib/seo/jsonld'

export const metadata: Metadata = toNextMetadata(PARITY_META.leadership)

export default async function LeadershipPage() {
  const [member, settings] = await Promise.all([getTeamMember(), getSiteSettings()])

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Leadership' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: member.name,
        jobTitle: member.role,
        worksFor: { '@id': ORG_ID },
        email: member.email,
        url: `${SITE_URL}/about/leadership`,
      },
      buildBreadcrumbJsonLd(breadcrumbs, '/about/leadership'),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LeadershipView
        data={{
          name: member.name,
          role: member.role,
          summary: member.summary,
          email: member.email,
          phone: member.phone,
          linkedinUrl: member.linkedinUrl,
          bio: member.bio,
          experience: member.experience,
          areasOfWork: member.areasOfWork,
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
