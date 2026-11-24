import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getPublishedEquipmentCategories,
  getPublishedMachine,
  getPublishedMachines,
} from '@/lib/payload'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { buildBreadcrumbJsonLd, buildMachineProductJsonLd } from '@/lib/seo/jsonld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { MachineDetailView, type MachineDetailViewProps } from '@/components/pages/MachineDetailView'

export async function generateStaticParams() {
  const machines = await getPublishedMachines()
  return machines.map((m) => ({
    category: m.categorySlug,
    slug: m.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}): Promise<Metadata> {
  const { category, slug } = await params
  const found = await getPublishedMachine(category, slug)
  if (!found) return {}
  const { category: cat, machine } = found
  return buildPageMetadata({
    title: `${machine.name} for Hire | Shena Works`,
    description: `Hire our ${machine.make} ${machine.model} ${cat.singular} with operator in Meru and across Kenya. ${machine.capacity}. Check availability and request a quote.`,
    path: `/equipment/${cat.slug}/${machine.slug}`,
  })
}

const MACHINE_SELECT_LABEL: Record<string, string> = {
  'crawler-excavator': 'Crawler excavator',
  'motor-grader': 'Motor grader',
  'vibratory-roller': 'Single-drum vibratory roller',
  'crawler-bulldozer': 'Crawler bulldozer',
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const found = await getPublishedMachine(category, slug)
  if (!found) notFound()

  const { category: cat, machine } = found
  const isAvailable = machine.availability === 'available'
  const path = `/equipment/${cat.slug}/${machine.slug}`

  const [allCategories, allMachines] = await Promise.all([
    getPublishedEquipmentCategories(),
    getPublishedMachines(),
  ])
  const catMap = new Map<string, string>()
  allCategories.forEach((c) => catMap.set(c.slug, c.name))

  const otherMachines = allMachines
    .filter((m) => m.slug !== machine.slug)
    .sort((a, b) => Number(b.categorySlug === machine.categorySlug) - Number(a.categorySlug === machine.categorySlug))
    .slice(0, 3)

  const gallery =
    machine.gallery && machine.gallery.length > 0
      ? machine.gallery.map((img, i) => ({
          src: img.url,
          alt: img.alt || `${machine.name}, image ${i + 1} of ${machine.gallery.length}`,
        }))
      : [{ src: machine.heroImage.url, alt: machine.heroImage.alt || machine.name }]

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Equipment', href: '/equipment' },
    { label: cat.name, href: `/equipment/${cat.slug}` },
    { label: machine.name },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildMachineProductJsonLd({
        name: machine.name,
        make: machine.make,
        model: machine.model,
        categoryName: cat.name,
        image: machine.heroImage.url,
        path,
        available: isAvailable,
      }),
      buildBreadcrumbJsonLd(breadcrumbs, path),
    ],
  }

  const viewData: MachineDetailViewProps = {
    name: machine.name,
    categoryName: cat.name,
    categorySingular: cat.singular.charAt(0).toUpperCase() + cat.singular.slice(1),
    categoryHref: `/equipment/${cat.slug}`,
    availabilityLabel: isAvailable ? 'Available' : 'Currently on hire',
    summary: machine.capacity || machine.uses[0]?.description || `${machine.name}, hired with our own operator.`,
    whatsappHref: buildWhatsAppUrl({
      type: 'machine',
      machineName: machine.name,
      make: machine.make,
      model: machine.model,
    }),
    sourcePage: path,
    defaultEquipmentOption: MACHINE_SELECT_LABEL[machine.slug] || machine.name,
    gallery,
    uses: machine.uses,
    hireTerms: [
      { term: 'Operator', value: machine.hireTerms.operator },
      { term: 'Fuel', value: machine.hireTerms.fuel },
      { term: 'Transport', value: machine.hireTerms.transport },
      { term: 'Service area', value: machine.hireTerms.serviceArea },
    ],
    otherMachines: otherMachines.map((m) => ({
      href: `/equipment/${m.categorySlug}/${m.slug}`,
      imageSrc: m.heroImage.url,
      imageAlt: m.heroImage.alt || m.name,
      categoryName: catMap.get(m.categorySlug) || m.categorySlug,
      name: m.name,
      meta: m.capacity || m.uses[0]?.description || '',
      availabilityLabel: m.availability === 'available' ? 'Available' : 'Currently on hire',
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MachineDetailView data={viewData} />
    </>
  )
}
