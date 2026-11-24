import React from 'react'
import {
  getChildServices,
  getMachinesBySlugs,
  getProjectsByService,
  getPublishedEquipmentCategories,
  getPublishedServices,
  getSiteSettings,
} from '@/lib/payload'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '@/lib/seo/jsonld'
import type { ServiceRecord } from '@/types/content'
import type { BreadcrumbItem } from '@/components/ui/Breadcrumb'
import { ServiceDetailView, type ServiceDetailViewProps } from '@/components/pages/ServiceDetailView'

export interface ServiceDetailTemplateProps {
  service: ServiceRecord
  breadcrumbs: BreadcrumbItem[]
  path: string
}

export async function ServiceDetailTemplate({
  service,
  breadcrumbs,
  path,
}: ServiceDetailTemplateProps) {
  const [
    childServices,
    allProjects,
    allServices,
    equipmentUsedAll,
    equipmentCategories,
    settings,
  ] = await Promise.all([
    getChildServices(service.slug),
    getProjectsByService(service.slug),
    getPublishedServices(),
    getMachinesBySlugs(service.equipmentSlugs || []),
    getPublishedEquipmentCategories(),
    getSiteSettings(),
  ])

  const serviceNameMap = new Map<string, string>()
  for (const s of allServices) {
    serviceNameMap.set(s.slug, s.shortTitle || s.title)
  }

  const categoryNameMap = new Map<string, string>()
  for (const c of equipmentCategories) {
    categoryNameMap.set(c.slug, c.name)
  }

  const relatedProjects = allProjects.slice(0, 3)
  const equipmentUsed = equipmentUsedAll.slice(0, 3)
  const whatsappUrl = buildWhatsAppUrl({ type: 'service', serviceTitle: service.title })

  const phoneDisplay = settings?.contact?.phoneDisplay || '+254 718 971 896'
  const phoneE164 = settings?.contact?.phoneE164?.replace(/[\s-]/g, '') || '+254718971896'
  const email = settings?.contact?.email || 'shenaworksltd@gmail.com'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildServiceJsonLd({
        name: service.title,
        description: service.metaDescription,
        path,
        serviceType: service.group,
      }),
      buildBreadcrumbJsonLd(breadcrumbs, path),
      ...(service.faqs && service.faqs.length > 0 ? [buildFaqJsonLd(service.faqs)] : []),
    ],
  }

  const shortTitle = service.shortTitle || service.title
  const shortLower = shortTitle.toLowerCase()
  const processArticle = /^[aeiou]/i.test(shortLower) ? 'an' : 'a'
  const ctaLabel = service.ctaLabel || 'Request a quote'

  const viewData: ServiceDetailViewProps = {
    breadcrumbs: breadcrumbs.map((b) => ({ label: b.label, href: b.href })),
    group: service.group,
    heroHeadline: service.heroHeadline || service.title,
    heroLead: service.heroLead || service.summary,
    heroImage: {
      src: service.heroImage?.url || '/media/service-roads.jpg',
      alt: service.heroImage?.alt || service.title,
    },
    ctaLabel,
    whatsappUrl,
    keyFacts: (service.keyFacts || []).map((kf) => ({ term: kf.term, value: kf.value })),
    intro: service.intro || [],
    scope: (service.scope || []).map((item) => ({
      title: item.title,
      description: item.description,
    })),
    subServices: childServices.map((child) => ({
      slug: child.slug,
      href: `/services/${service.slug}/${child.slug}`,
      imageSrc: child.heroImage?.url || '/media/service-cabro.jpg',
      imageAlt: child.heroImage?.alt || child.title,
      group: child.group,
      title: child.title,
      summary: child.summary,
    })),
    processHeading: `How ${processArticle} ${shortLower} job runs`,
    process: (service.process || []).map((step) => ({
      title: step.title,
      description: step.description,
    })),
    relatedProjectsHeading: `${shortTitle} we’ve delivered`,
    relatedProjectsHref: `/projects?service=${service.slug}`,
    relatedProjects: relatedProjects.map((p) => ({
      slug: p.slug,
      imageSrc: p.heroImage?.url || '/media/project-black-perch.jpg',
      imageAlt: p.heroImage?.alt || p.title,
      servicesText: (p.serviceSlugs || [])
        .map((slug) => serviceNameMap.get(slug) || slug)
        .join(', '),
      title: p.title,
      locationText: p.location?.town
        ? `${p.location.town}, KE`
        : p.location?.county
          ? `${p.location.county}, KE`
          : 'Kenya',
    })),
    equipmentUsed: equipmentUsed.map((m) => {
      const categorySlug = m.categorySlug || 'excavators'
      return {
        slug: m.slug,
        categorySlug,
        categoryLabel: categoryNameMap.get(categorySlug) || categorySlug,
        imageSrc: m.heroImage?.url || '/media/equip-excavator.jpg',
        imageAlt: m.heroImage?.alt || m.name,
        name: m.name,
      }
    }),
    faqs: (service.faqs || []).map((f) => ({ question: f.question, answer: f.answer })),
    formOverline: ctaLabel,
    formHeading: service.formHeading || `Get a quote for ${shortLower}`,
    formIntro:
      service.formIntro ||
      'Tell us the location, approximate length or area, and your required scope.',
    formType: service.formType || 'project',
    serviceSlug: service.slug,
    sourcePage: path,
    phoneDisplay,
    phoneE164,
    email,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailView data={viewData} />
    </>
  )
}
