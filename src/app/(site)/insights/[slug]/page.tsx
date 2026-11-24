import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { formatPostDate } from '@/lib/format'
import {
  getPublishedPostBySlug,
  getPublishedPostCategories,
  getPublishedPosts,
  getPublishedServiceBySlug,
  getTeamMember,
} from '@/lib/payload'
import { buildArticleJsonLd, buildBreadcrumbJsonLd, SITE_URL } from '@/lib/seo/jsonld'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { ArticleView, type ArticleViewProps } from '@/components/pages/ArticleView'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPostBySlug(slug)
  if (!post) return {}
  return buildPageMetadata({
    title: `${post.title} | Shena Works`,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
  })
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPublishedPostBySlug(slug)
  if (!post) notFound()

  const [categories, author, relatedService, allPosts] = await Promise.all([
    getPublishedPostCategories(),
    getTeamMember(),
    post.relatedServiceSlug ? getPublishedServiceBySlug(post.relatedServiceSlug) : Promise.resolve(undefined),
    getPublishedPosts(),
  ])

  const catMap = new Map<string, string>()
  categories.forEach((c) => catMap.set(c.slug, c.name))
  const category = categories.find((c) => c.slug === post.categorySlug)

  const sameCategory = allPosts.filter((p) => p.slug !== post.slug && p.categorySlug === post.categorySlug)
  const otherPosts = allPosts.filter((p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug)
  const relatedPosts = [...sameCategory, ...otherPosts].slice(0, 3)

  const path = `/insights/${post.slug}`
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: post.title },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildArticleJsonLd({
        headline: post.title,
        description: post.excerpt,
        image: post.coverImage.url,
        datePublished: post.publishedAt,
        authorName: author.name,
        path,
      }),
      buildBreadcrumbJsonLd(breadcrumbs, path),
    ],
  }

  const formattedDate = formatPostDate(post.publishedAt)
  const viewData: ArticleViewProps = {
    breadcrumbLabel: post.title.split(':')[0] || post.title,
    categoryName: category?.name || 'Insights',
    title: post.title,
    metaLine: `By ${author.name} · ${formattedDate} · ${post.readingTimeMinutes} min read`,
    coverImage: {
      src: post.coverImage.url,
      alt: post.coverImage.alt || post.title,
      caption: post.coverImage.caption || undefined,
    },
    sections: post.sections,
    shareUrl: `${SITE_URL}${path}`,
    author: {
      name: author.name,
      role: `${author.role}, Shena Works`,
    },
    relatedService: relatedService
      ? {
          imageSrc: relatedService.heroImage.url,
          imageAlt: relatedService.heroImage.alt || relatedService.title,
          title: relatedService.title,
          summary: relatedService.summary,
          ctaLabel: relatedService.ctaLabel || 'Request a quote',
          ctaHref: `/contact?type=${relatedService.formType || 'project'}&service=${relatedService.slug}`,
        }
      : null,
    relatedPosts: relatedPosts.map((rp) => ({
      href: `/insights/${rp.slug}`,
      imageSrc: rp.coverImage.url,
      categoryName: catMap.get(rp.categorySlug) || 'Insights',
      title: rp.title,
      excerpt: rp.excerpt,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleView data={viewData} />
    </>
  )
}
