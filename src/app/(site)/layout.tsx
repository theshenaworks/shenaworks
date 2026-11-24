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
        hasInsights: posts.length > 0,
        hasCredentials: credentials.length > 0,
        linkedinUrl: settings.social.linkedinUrl,
        facebookUrl: settings.social.facebookUrl,
      }
    } catch {
      // Allow error boundaries (error.tsx) to render chrome even if Payload is unreachable.
    }
  }

  const routeClassInitScript = `(function(){try{var p=location.pathname||'/';var isProj=p==='/parity/project'||(p.indexOf('/projects/')===0&&p!=='/projects/');var isMach=p==='/parity/machine'||/^\\/equipment\\/[^/]+\\/[^/]+/.test(p);var hw=isProj||isMach||p.indexOf('/insights/')===0||['/contact','/cookies','/privacy','/thank-you','/about/leadership','/about/credentials-and-safety','/insights','/parity/contact','/parity/cookies','/parity/credentials','/parity/insights','/parity/article','/parity/leadership','/parity/privacy','/parity/thank-you','/parity/not-found'].indexOf(p)!==-1;var hwPad=isProj||isMach;var js=isProj||p==='/projects'||p==='/parity/projects';if(js)document.documentElement.classList.add('js');if(!hw&&!hwPad)return;function apply(){if(!document.body)return false;if(hw)document.body.classList.add('hw');if(hwPad)document.body.classList.add('hw-pad');return true;}if(!apply()){var mo=new MutationObserver(function(){if(apply())mo.disconnect();});mo.observe(document.documentElement,{childList:true});}}catch(e){}})();`

  return (
    <html lang="en-KE" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: routeClassInitScript }} />
      </head>
      <body suppressHydrationWarning>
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
