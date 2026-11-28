import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getFeaturedMachines,
  getProjectsByCounty,
  getPublishedEquipmentCategories,
  getPublishedLocationBySlug,
  getPublishedLocations,
  getPublishedServices,
  getSiteSettings,
} from '@/lib/payload'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, ORG_ID, SITE_URL } from '@/lib/seo/jsonld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { LocationView } from '@/components/pages/LocationView'

export async function generateStaticParams() {
  const locs = await getPublishedLocations()
  return locs.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const loc = await getPublishedLocationBySlug(slug)
  if (!loc) return {}
  return buildPageMetadata({
    title: loc.metaTitle,
    description: loc.metaDescription,
    path: `/locations/${loc.slug}`,
  })
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const location = await getPublishedLocationBySlug(slug)
  if (!location) notFound()

  const [settings, services, allCountyProjects, machines, categories] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getProjectsByCounty(location.county),
    getFeaturedMachines(),
    getPublishedEquipmentCategories(),
  ])

  const serviceMap = new Map(services.map((s) => [s.slug, s.shortTitle || s.title]))
  const catMap = new Map(categories.map((c) => [c.slug, c.name]))

  const phoneDisplay = settings.contact.phoneDisplay
  const phoneHref = `tel:${settings.contact.phoneE164.replace(/[\s-]/g, '')}`
  const whatsappHref = buildWhatsAppUrl({ type: 'location', town: location.town })

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: location.town },
  ]

  const path = `/locations/${location.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GeneralContractor',
        '@id': `${SITE_URL}${path}#branch`,
        name: `${settings.company.legalName} — ${location.town}`,
        parentOrganization: { '@id': ORG_ID },
        telephone: settings.contact.phoneE164,
        email: location.email || settings.contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: location.address,
          addressLocality: location.town,
          addressRegion: location.county,
          ...(location.slug === 'meru' ? { postalCode: '60200' } : {}),
          addressCountry: 'KE',
        },
        ...(location.slug === 'meru'
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 0.0543804,
                longitude: 37.6410162,
              },
            }
          : {}),
        areaServed: location.county,
      },
      buildBreadcrumbJsonLd(breadcrumbs, path),
      ...(location.faqs.length > 0 ? [buildFaqJsonLd(location.faqs)] : []),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LocationView
        data={{
          slug: location.slug,
          town: location.town,
          county: location.county,
          heroHeadline: location.heroHeadline || `Road and building contractors in ${location.town}`,
          heroLead: location.heroLead,
          heroImage: {
            src: location.heroImage.url,
            alt: location.heroImage.alt,
          },
          officeSubtitle: location.slug === 'meru' ? 'Headquarters and plant yard' : 'Branch office',
          address: location.address,
          directionsUrl: location.directionsUrl,
          mapEmbedUrl: location.mapEmbedUrl || undefined,
          hours: location.hours,
          phoneDisplay,
          phoneHref,
          whatsappHref,
          email: location.email || settings.contact.email,
          intro: location.intro,
          services: services.slice(0, 6).map((s) => ({
            slug: s.slug,
            href: s.parentSlug ? `/services/${s.parentSlug}/${s.slug}` : `/services/${s.slug}`,
            group: s.group,
            title: s.title,
            summary: s.summary,
            imageSrc: s.heroImage.url,
            imageAlt: s.heroImage.alt,
          })),
          projects: allCountyProjects.slice(0, 6).map((p) => ({
            slug: p.slug,
            title: p.title,
            servicesText: p.serviceSlugs.map((sl) => serviceMap.get(sl) || sl).join(', '),
            locationLabel: p.location.town ? `${p.location.town}, KE` : `${p.location.county}, KE`,
            imageSrc: p.heroImage.url,
            imageAlt: p.heroImage.alt,
          })),
          machines: machines.slice(0, 3).map((m) => ({
            slug: m.slug,
            categorySlug: m.categorySlug,
            categoryName: catMap.get(m.categorySlug) || m.categorySlug,
            name: m.name,
            meta: m.capacity || `${m.make} ${m.model}`,
            imageSrc: m.heroImage.url,
            imageAlt: m.heroImage.alt,
          })),
          faqs: location.faqs,
          cta: {
            imageSrc: settings.ctaImage.url,
            imageAlt: settings.ctaImage.alt,
            phoneDisplay,
            phoneHref,
            whatsappHref: `https://wa.me/${settings.contact.whatsappNumber}?text=${encodeURIComponent(
              'Hello Shena Works, I found you on your website and would like to talk about a project.',
            )}`,
          },
        }}
      />
    </>
  )
}
