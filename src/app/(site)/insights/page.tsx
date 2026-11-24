import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { InsightsView } from '@/components/pages/InsightsView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getPublishedPostCategories, getPublishedPosts } from '@/lib/payload'
import { buildBlogJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo/jsonld'

export const metadata: Metadata = toNextMetadata(PARITY_META.insights)

export default async function InsightsPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string | string[]; category?: string | string[] }>
}) {
  const [posts, categories, params] = await Promise.all([
    getPublishedPosts(),
    getPublishedPostCategories(),
    searchParams || Promise.resolve({} as { q?: string | string[]; category?: string | string[] }),
  ])

  // SITE-PLAN.md §8: Hold back /insights until >= 1 published post exists.
  if (posts.length === 0) {
    notFound()
  }

  const rawQ = Array.isArray(params.q) ? params.q[0] : params.q
  const rawCat = Array.isArray(params.category) ? params.category[0] : params.category
  const q = (rawQ || '').trim()
  const qLower = q.toLowerCase()
  const category = (rawCat || '').trim()
  const hasFilter = Boolean(qLower || category)

  const catMap = new Map(categories.map((c) => [c.slug, c.name]))
  let visibleCount = 0
  const mappedPosts = posts.map((p) => {
    const matchesCat = !category || p.categorySlug === category
    const matchesQ = !qLower || `${p.title} ${p.excerpt}`.toLowerCase().includes(qLower)
    const visible = matchesCat && matchesQ
    if (visible) visibleCount++
    return {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      categorySlug: p.categorySlug,
      categoryName: catMap.get(p.categorySlug) || 'Insights',
      imageSrc: p.coverImage.url,
      hiddenInitial: !visible,
    }
  })

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBlogJsonLd({
        name: 'Insights | Shena Works Limited',
        description:
          'Practical articles on road construction, cabro paving, plant hire and building in Kenya, written from Shena Works’ own projects.',
        path: '/insights',
      }),
      buildBreadcrumbJsonLd(breadcrumbs, '/insights'),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InsightsView
        data={{
          categories: categories.map((c) => ({ slug: c.slug, name: c.name })),
          posts: mappedPosts,
          initialQuery: q,
          initialCategory: category,
          initialCountText: `Showing ${visibleCount} of ${posts.length} articles`,
          hidePromoInitial: hasFilter,
          showEmptyInitial: visibleCount === 0,
        }}
      />
    </>
  )
}
