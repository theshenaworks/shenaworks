import React from 'react'
import type { Metadata } from 'next'
import { NotFoundView } from '@/components/pages/NotFoundView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'

export const metadata: Metadata = toNextMetadata(PARITY_META['not-found'])

export default function NotFoundPage() {
  return <NotFoundView />
}
