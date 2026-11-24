import React from 'react'
import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { ThankYouTracker } from '@/components/analytics/ThankYouTracker'
import { ThankYouView } from '@/components/pages/ThankYouView'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'

export const metadata: Metadata = toNextMetadata(PARITY_META['thank-you'])

export default async function ThankYouPage() {
  const cookieStore = await cookies()
  const lastEnquiryRaw = cookieStore.get('sw_last_enquiry')?.value
  let lastEnquiry: {
    ref?: string
    type?: string
    service?: string
    equipment?: string
    sourcePage?: string
  } | null = null

  if (lastEnquiryRaw) {
    try {
      lastEnquiry = JSON.parse(lastEnquiryRaw)
    } catch {
      // ignore malformed cookie
    }
  }

  const reference = lastEnquiry?.ref || cookieStore.get('sw_enquiry_ref')?.value || null

  return (
    <>
      <ThankYouTracker enquiry={lastEnquiry} />
      <ThankYouView enquiryRef={reference} />
    </>
  )
}
