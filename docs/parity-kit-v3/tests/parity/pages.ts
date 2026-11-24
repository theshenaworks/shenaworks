// The pages under test. 'ref' is the path of the reference page (served from .parity/ref),
// 'target' is the route in your Next.js app that renders the same page with FIXTURE content.
// kind selects the page-specific behaviour tests.
export type PageCfg = { name: string; ref: string; target: string; kind: 'home' | 'contact' | 'plain' }

export const REF_BASE = process.env.REF_BASE ?? 'http://localhost:4173'
export const TARGET_BASE = process.env.TARGET_BASE ?? 'http://localhost:3000'

export const PAGES: PageCfg[] = process.env.PARITY_PAGES
  ? JSON.parse(process.env.PARITY_PAGES)
  : [
      { name: 'home', ref: '/index.html', target: '/parity/home', kind: 'home' },
      { name: 'contact', ref: '/contact.html', target: '/parity/contact', kind: 'contact' },
      { name: 'about', ref: '/about.html', target: '/parity/about', kind: 'plain' },
      { name: 'leadership', ref: '/leadership.html', target: '/parity/leadership', kind: 'plain' },
      { name: 'credentials', ref: '/credentials-and-safety.html', target: '/parity/credentials', kind: 'plain' },
      { name: 'services', ref: '/services.html', target: '/parity/services', kind: 'plain' },
      { name: 'service', ref: '/road-construction-and-earthworks.html', target: '/parity/service', kind: 'plain' },
      { name: 'projects', ref: '/projects.html', target: '/parity/projects', kind: 'plain' },
      { name: 'project', ref: '/the-black-perch-lounge.html', target: '/parity/project', kind: 'plain' },
      { name: 'equipment', ref: '/equipment.html', target: '/parity/equipment', kind: 'plain' },
      { name: 'excavators', ref: '/equipment-excavators.html', target: '/parity/excavators', kind: 'plain' },
      { name: 'machine', ref: '/equipment-crawler-excavator.html', target: '/parity/machine', kind: 'plain' },
      { name: 'location', ref: '/location-meru.html', target: '/parity/location', kind: 'plain' },
      { name: 'insights', ref: '/insights.html', target: '/parity/insights', kind: 'plain' },
      { name: 'article', ref: '/insights-article.html', target: '/parity/article', kind: 'plain' },
      { name: 'privacy', ref: '/privacy.html', target: '/parity/privacy', kind: 'plain' },
      { name: 'cookies', ref: '/cookies.html', target: '/parity/cookies', kind: 'plain' },
      { name: 'thank-you', ref: '/thank-you.html', target: '/parity/thank-you', kind: 'plain' },
      { name: 'not-found', ref: '/404.html', target: '/parity/not-found', kind: 'plain' },
      // all 19 prototype pages are listed above; add any new page here: { name, ref: '/<file>.html', target: '/parity/<name>', kind: 'plain' }
    ]

export const refUrl = (p: PageCfg) => REF_BASE + p.ref
export const targetUrl = (p: PageCfg) => TARGET_BASE + p.target
