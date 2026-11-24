'use client'

import {
  useArticleShareBehavior,
  useHireFormBehavior,
  useInlineContactFormBehavior,
  useInsightsFilterBehavior,
  useMachineGalleryBehavior,
  useProjectGalleryBehavior,
  useProjectsFilterBehavior,
  useThankYouBehavior,
} from '@/hooks/usePageBehaviors'

export function ThankYouBehaviors({ enquiryRef }: { enquiryRef?: string | null }) {
  useThankYouBehavior(enquiryRef)
  return null
}

export function InsightsBehaviors() {
  useInsightsFilterBehavior()
  return null
}

export function ArticleBehaviors() {
  useArticleShareBehavior()
  return null
}

export function CredentialsBehaviors() {
  useInlineContactFormBehavior('credentials')
  return null
}

export function ServiceBehaviors() {
  useInlineContactFormBehavior('service')
  return null
}

export function ProjectsBehaviors() {
  useProjectsFilterBehavior()
  return null
}

export function ProjectDetailBehaviors() {
  useProjectGalleryBehavior()
  return null
}

export function HireFormBehaviors() {
  useHireFormBehavior()
  return null
}

export function MachineDetailBehaviors() {
  useHireFormBehavior()
  useMachineGalleryBehavior()
  return null
}
