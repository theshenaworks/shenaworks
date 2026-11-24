import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getMachinesBySlugs,
  getPublishedProjectBySlug,
  getPublishedProjects,
  getPublishedServices,
  getSiteSettings,
} from '@/lib/payload'
import { SITE_URL } from '@/lib/seo/jsonld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { MEDIA_PATHS } from '@/lib/media'
import { ProjectDetailView, type ProjectDetailViewProps } from '@/components/pages/ProjectDetailView'
import { PROJECT_FIXTURE_PROPS } from '@/content/fixtures/project'

export async function generateStaticParams() {
  const projects = await getPublishedProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getPublishedProjectBySlug(slug)
  if (!project) return {}
  return buildPageMetadata({
    title: project.metaTitle,
    description: project.metaDescription,
    path: `/projects/${project.slug}`,
    ogSubtitle: `${project.location.town}, ${project.location.county}`,
  })
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getPublishedProjectBySlug(slug)
  if (!project) notFound()

  const [allServices, linkedMachines, allProjects, settings] = await Promise.all([
    getPublishedServices(),
    getMachinesBySlugs(project.equipmentSlugs),
    getPublishedProjects(),
    getSiteSettings(),
  ])

  const linkedServices = allServices.filter((s) => project.serviceSlugs.includes(s.slug))
  const otherProjects = allProjects.filter((p) => p.slug !== project.slug)
  const sortedRelated = [
    ...otherProjects.filter((p) => p.serviceSlugs.some((s) => project.serviceSlugs.includes(s))),
    ...otherProjects.filter((p) => !p.serviceSlugs.some((s) => project.serviceSlugs.includes(s))),
  ].slice(0, 4)

  const phoneDisplay = settings.contact?.phoneDisplay || '+254 718 971 896'
  const phoneE164 = settings.contact?.phoneE164 || '+254718971896'
  const whatsappNumber = settings.contact?.whatsappNumber || '254718971896'
  const email = settings.contact?.email || 'shenaworksltd@gmail.com'

  const serviceLinks = linkedServices.map((s) => ({
    href: s.parentSlug ? `/services/${s.parentSlug}/${s.slug}` : `/services/${s.slug}`,
    label: s.title,
  }))

  const equipmentLinks = linkedMachines.map((m) => ({
    href: `/equipment/${m.categorySlug}/${m.slug}`,
    label: m.name,
  }))

  const gallerySlides =
    project.gallery && project.gallery.length > 0
      ? project.gallery.map((img) => ({
          src: img.url,
          alt: img.alt || project.title,
          caption: img.caption || img.alt || project.title,
        }))
      : [
          {
            src: project.heroImage.url,
            alt: project.heroImage.alt || project.title,
            caption: project.heroImage.caption || project.heroImage.alt || project.title,
          },
        ]

  const primaryServiceSlug = project.serviceSlugs[0] || 'general-construction'
  const locationLabel = project.location.town
    ? `${project.location.town}, KE`
    : `${project.location.county}, KE`

  const viewData: ProjectDetailViewProps = {
    title: project.title,
    locationLabel,
    heroImage: {
      src: project.heroImage.url,
      alt: project.heroImage.alt || project.title,
    },
    clientType: project.clientType,
    status: project.status,
    role: project.role,
    deliveringCompany: project.deliveringCompany,
    servicesTop: serviceLinks,
    brief: project.brief,
    work: project.work,
    result: project.result,
    contact: {
      ...PROJECT_FIXTURE_PROPS.contact,
      phoneHref: `tel:${phoneE164.replace(/[\s-]/g, '')}`,
      phoneAriaLabel: `Call ${phoneDisplay}`,
      whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello Shena Works, I saw the ${project.title} project and would like to talk about something similar.`,
      )}`,
      emailHref: `mailto:${email}`,
    },
    stats: (project.keyFigures || []).map((fig) => ({
      value: fig.value,
      label: fig.label,
    })),
    gallery: gallerySlides,
    equipmentUsed: equipmentLinks,
    relatedServices: serviceLinks,
    relatedProjects: sortedRelated.map((rp) => ({
      href: `/projects/${rp.slug}`,
      imageSrc: rp.heroImage.url,
      category: rp.clientType,
      title: rp.title,
      location: rp.location.town ? `${rp.location.town}, KE` : `${rp.location.county}, KE`,
    })),
    cta: {
      imageSrc: settings.ctaImage?.url || MEDIA_PATHS.ctaSite,
      imageAlt: settings.ctaImage?.alt || 'People and machines on a Shena road site',
      quoteHref: `/contact?type=project&service=${encodeURIComponent(primaryServiceSlug)}`,
      phoneDisplay,
      phoneHref: `tel:${phoneE164.replace(/[\s-]/g, '')}`,
      whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hello Shena Works, I found you on your website and would like to talk about a project.',
      )}`,
    },
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: project.title,
    url: `${SITE_URL}/projects/${project.slug}`,
    description: project.metaDescription,
    about: {
      '@type': 'Organization',
      name: settings.company?.legalName || 'Shena Works Limited',
      url: `${SITE_URL}/`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailView data={viewData} />
    </>
  )
}
