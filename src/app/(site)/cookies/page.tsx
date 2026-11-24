import React from 'react'
import type { Metadata } from 'next'
import { CookiesView } from '@/components/pages/CookiesView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getLegalPageBySlug } from '@/lib/payload'

export const metadata: Metadata = toNextMetadata(PARITY_META.cookies)

export default async function CookiesPage() {
  const legal = await getLegalPageBySlug('cookies')

  return (
    <>
      {PARITY_META.cookies.jsonLd.map((ld, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <CookiesView lastUpdated={legal?.lastUpdated || undefined} />
    </>
  )
}
