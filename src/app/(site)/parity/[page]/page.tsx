import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomeView } from '@/components/pages/HomeView'
import { ContactView } from '@/components/pages/ContactView'
import { AboutView } from '@/components/pages/AboutView'
import { LeadershipView } from '@/components/pages/LeadershipView'
import { CredentialsView } from '@/components/pages/CredentialsView'
import { ServicesView } from '@/components/pages/ServicesView'
import { ServiceDetailView } from '@/components/pages/ServiceDetailView'
import { ProjectsView } from '@/components/pages/ProjectsView'
import { ProjectDetailView } from '@/components/pages/ProjectDetailView'
import { EquipmentView } from '@/components/pages/EquipmentView'
import { EquipmentCategoryView } from '@/components/pages/EquipmentCategoryView'
import { MachineDetailView } from '@/components/pages/MachineDetailView'
import { LocationView } from '@/components/pages/LocationView'
import { InsightsView } from '@/components/pages/InsightsView'
import { ArticleView } from '@/components/pages/ArticleView'
import { PrivacyView } from '@/components/pages/PrivacyView'
import { CookiesView } from '@/components/pages/CookiesView'
import { ThankYouView } from '@/components/pages/ThankYouView'
import { NotFoundView } from '@/components/pages/NotFoundView'
import { HOME_FIXTURE_PROPS } from '@/content/fixtures/home'
import { CONTACT_FIXTURE_PROPS } from '@/content/fixtures/contact'
import { PARITY_META, toNextMetadata } from '@/content/fixtures/parityMeta'

export const dynamic = 'force-dynamic'

type Params = { page: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  if (process.env.PARITY !== '1') return {}
  const { page } = await params
  const meta = PARITY_META[page]
  if (!meta) return {}
  return toNextMetadata(meta)
}

export default async function ParityFixturePage({ params }: { params: Promise<Params> }) {
  if (process.env.PARITY !== '1') {
    notFound()
  }

  const { page } = await params
  const meta = PARITY_META[page]
  if (!meta) {
    notFound()
  }

  const ldScripts = meta.jsonLd.map((ld, idx) => (
    <script
      key={idx}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  ))

  let content: React.ReactNode = null
  switch (page) {
    case 'home':
      content = <HomeView {...HOME_FIXTURE_PROPS} />
      break
    case 'contact':
      content = <ContactView {...CONTACT_FIXTURE_PROPS} parityMode />
      break
    case 'about':
      content = <AboutView parityMode />
      break
    case 'leadership':
      content = <LeadershipView parityMode />
      break
    case 'credentials':
      content = <CredentialsView parityMode />
      break
    case 'services':
      content = <ServicesView parityMode />
      break
    case 'service':
      content = <ServiceDetailView parityMode />
      break
    case 'projects':
      content = <ProjectsView parityMode />
      break
    case 'project':
      content = <ProjectDetailView parityMode />
      break
    case 'equipment':
      content = <EquipmentView parityMode />
      break
    case 'excavators':
      content = <EquipmentCategoryView parityMode />
      break
    case 'machine':
      content = <MachineDetailView parityMode />
      break
    case 'location':
      content = <LocationView parityMode />
      break
    case 'insights':
      content = <InsightsView parityMode />
      break
    case 'article':
      content = <ArticleView parityMode />
      break
    case 'privacy':
      content = <PrivacyView />
      break
    case 'cookies':
      content = <CookiesView />
      break
    case 'thank-you':
      content = <ThankYouView />
      break
    case 'not-found':
      content = <NotFoundView />
      break
    default:
      notFound()
  }

  return (
    <>
      {ldScripts}
      {content}
    </>
  )
}
