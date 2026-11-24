import React from 'react'
import type { Metadata } from 'next'
import { PrivacyView } from '@/components/pages/PrivacyView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'
import { getLegalPageBySlug } from '@/lib/payload'

export const metadata: Metadata = toNextMetadata(PARITY_META.privacy)

export default async function PrivacyPage() {
  const legal = await getLegalPageBySlug('privacy')

  return (
    <>
      {PARITY_META.privacy.jsonLd.map((ld, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <PrivacyView lastUpdated={legal?.lastUpdated || undefined} />
    </>
  )
}
