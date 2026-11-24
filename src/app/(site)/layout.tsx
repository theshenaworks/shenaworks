import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import '@/styles/site.css'
import { LogoSprite } from '@/components/site/LogoSprite'
import { Scrim } from '@/components/site/Scrim'
import { SiteHeader } from '@/components/site/SiteHeader'
import { MobileDrawer } from '@/components/site/MobileDrawer'
import { SiteFooter, type SiteChromeLiveProps } from '@/components/site/SiteFooter'
import { MobileActionBar } from '@/components/site/MobileActionBar'
import { SiteChromeClient } from '@/components/site/SiteChromeClient'
import {
  getPublishedCredentials,
  getPublishedLocations,
  getPublishedPosts,
  getSiteSettings,
} from '@/lib/payload'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.shenaworksltd.com'),
  icons: {
    icon: '/brand/favicon.svg',
  },
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GA_ID || ''

  let liveChrome: SiteChromeLiveProps | undefined
  if (process.env.PARITY !== '1') {
    try {
      const [settings, locations, posts, credentials] = await Promise.all([
        getSiteSettings(),
        getPublishedLocations(),
        getPublishedPosts(),
        getPublishedCredentials(),
      ])
      liveChrome = {
        phoneDisplay: settings.contact.phoneDisplay,
        phoneE164: settings.contact.phoneE164,
        whatsappNumber: settings.contact.whatsappNumber,
        email: settings.contact.email,
        hasNairobi: locations.some((l) => l.slug === 'nairobi'),
        hasInsights: posts.length > 0,
        hasCredentials: credentials.length > 0,
        linkedinUrl: settings.social.linkedinUrl,
        facebookUrl: settings.social.facebookUrl,
      }
    } catch {
      // Allow error boundaries (error.tsx) to render chrome even if Payload is unreachable.
    }
  }

  return (
    <html lang="en-KE" suppressHydrationWarning>
      <body>
        <LogoSprite />
        <Scrim />
        <SiteHeader live={liveChrome} />
        <MobileDrawer live={liveChrome} />
        {children}
        <SiteFooter live={liveChrome} />
        <MobileActionBar live={liveChrome} />
        <SiteChromeClient />
        {gaId ? (
          <Script id="sw-ga-id" strategy="afterInteractive">
            {`window.SW_GA_ID=${JSON.stringify(gaId)};`}
          </Script>
        ) : null}
        <Script src="/cookie-banner.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
