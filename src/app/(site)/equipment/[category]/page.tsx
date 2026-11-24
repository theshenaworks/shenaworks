import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getEquipmentCategoryBySlug,
  getEquipmentIndex,
  getMachinesByCategory,
  getPublishedEquipmentCategories,
  getPublishedProjects,
  getPublishedServices,
} from '@/lib/payload'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo/jsonld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import type { KeyFactItem } from '@/types/content'
import {
  DEFAULT_EQUIPMENT_SELECT_OPTIONS,
  EquipmentCategoryView,
  type EquipmentCategoryViewProps,
} from '@/components/pages/EquipmentCategoryView'

export async function generateStaticParams() {
  const categories = await getPublishedEquipmentCategories()
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const cat = await getEquipmentCategoryBySlug(category)
  if (!cat) return {}
  return buildPageMetadata({
    title: cat.metaTitle,
    description: cat.metaDescription,
    path: `/equipment/${cat.slug}`,
  })
}

const DEFAULT_TERMS: KeyFactItem[] = [
  { term: 'Operator', value: 'Included with every machine' },
  { term: 'Fuel', value: 'Dry or wet rate, stated on your quote' },
  { term: 'Transport', value: 'Low-loader delivery quoted by distance' },
  { term: 'Service area', value: 'Meru County and surrounding counties; further by arrangement' },
  { term: 'Rates', value: 'Quoted per job' },
]

export default async function EquipmentCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = await getEquipmentCategoryBySlug(category)
  if (!cat) notFound()

  const [machines, indexData, allProjects, allServices] = await Promise.all([
    getMachinesByCategory(cat.slug),
    getEquipmentIndex(),
    getPublishedProjects(),
    getPublishedServices(),
  ])

  const serviceNameMap = new Map<string, string>()
  for (const s of allServices) {
    serviceNameMap.set(s.slug, s.shortTitle || s.title)
  }

  const machineSlugs = new Set(machines.map((m) => m.slug))
  const matchingProjects = allProjects.filter((p) =>
    p.equipmentSlugs.some((slug) => machineSlugs.has(slug))
  )
  const relatedProjectsSource =
    matchingProjects.length > 0 ? matchingProjects.slice(0, 3) : allProjects.slice(0, 3)

  const whatsappUrl = buildWhatsAppUrl({
    type: 'equipment',
    categoryName: cat.name,
  })

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Equipment', href: '/equipment' },
    { label: cat.name },
  ]

  const faqs = cat.faqs && cat.faqs.length > 0 ? cat.faqs : indexData.faqs || []
  const terms: KeyFactItem[] =
    indexData.hireTerms && indexData.hireTerms.length > 0 ? indexData.hireTerms : DEFAULT_TERMS

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(breadcrumbs, `/equipment/${cat.slug}`),
      ...(faqs.length > 0 ? [buildFaqJsonLd(faqs)] : []),
    ],
  }

  const singularLower = (cat.singular || cat.name.replace(/s$/, '')).toLowerCase()
  const pluralLower = (cat.plural || cat.name).toLowerCase()
  const article = cat.article || (/^[aeiou]/i.test(singularLower) ? 'an' : 'a')
  const defaultEquipment =
    cat.slug === 'graders'
      ? 'Any motor grader'
      : cat.slug === 'rollers'
        ? 'Any roller'
        : cat.slug === 'bulldozers'
          ? 'Any bulldozer'
          : `Any ${singularLower}`

  const optionSet = new Set<string>(DEFAULT_EQUIPMENT_SELECT_OPTIONS)
  optionSet.add(defaultEquipment)
  for (const m of machines) {
    optionSet.add(m.name)
  }

  const viewData: EquipmentCategoryViewProps = {
    breadcrumbLabel: cat.name,
    overline: 'Equipment hire',
    heroHeadline: cat.heroHeadline || `${cat.name} hire in Meru and across Kenya`,
    heroLead: cat.heroLead || cat.summary,
    heroImage: {
      src: cat.heroImage?.url || '/media/equip-excavator.jpg',
      alt: cat.heroImage?.alt || `${cat.name} on site`,
    },
    whatsappUrl,
    hireTerms: terms.map((t) => ({ term: t.term, value: t.value })),
    intro: cat.intro || [],
    machinesHeadingSr: `${cat.name} for hire`,
    machines: machines.map((m) => ({
      slug: m.slug,
      categorySlug: cat.slug,
      imageSrc: m.heroImage?.url || cat.heroImage?.url || '/media/equip-grader.jpg',
      imageAlt: m.heroImage?.alt || m.name,
      overline: cat.singular || cat.name.replace(/s$/, ''),
      name: m.name,
      meta: m.capacity || `${m.make} ${m.model}`,
      availabilityLabel: m.availability === 'available' ? 'Available' : 'On hire, ask for dates',
    })),
    usesHeading: `What ${pluralLower} do on site`,
    uses: cat.uses || [],
    relatedProjectsHeading: `Projects that used our ${pluralLower}`,
    relatedProjects: relatedProjectsSource.map((p) => ({
      slug: p.slug,
      imageSrc: p.heroImage?.url || '/media/hero-roads.jpg',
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
    faqs: faqs.map((f) => ({ question: f.question, answer: f.answer })),
    enquiryHeading: `Hire ${article} ${singularLower}`,
    sourcePage: `/equipment/${cat.slug}`,
    defaultEquipment,
    equipmentOptions: Array.from(optionSet),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EquipmentCategoryView data={viewData} />
    </>
  )
}
