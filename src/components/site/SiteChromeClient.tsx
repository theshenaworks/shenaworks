'use client'

import { useEffect, useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import { trackEvent } from '@/lib/analytics'

function resolveRouteClasses(pathname: string | null): { hw: boolean; hwPad: boolean; htmlJs: boolean } {
  if (!pathname) return { hw: false, hwPad: false, htmlJs: false }

  const isProjectDetail =
    pathname === '/parity/project' || (pathname.startsWith('/projects/') && pathname !== '/projects/')
  const isMachineDetail =
    pathname === '/parity/machine' || /^\/equipment\/[^/]+\/[^/]+/.test(pathname)

  if (isProjectDetail) return { hw: true, hwPad: true, htmlJs: true }
  if (isMachineDetail) return { hw: true, hwPad: true, htmlJs: false }

  if (pathname === '/projects' || pathname === '/parity/projects') {
    return { hw: false, hwPad: false, htmlJs: true }
  }

  const hwPaths = new Set([
    '/contact',
    '/cookies',
    '/privacy',
    '/thank-you',
    '/about/leadership',
    '/about/credentials-and-safety',
    '/insights',
    '/parity/contact',
    '/parity/cookies',
    '/parity/credentials',
    '/parity/insights',
    '/parity/article',
    '/parity/leadership',
    '/parity/privacy',
    '/parity/thank-you',
    '/parity/not-found',
  ])

  if (hwPaths.has(pathname) || pathname.startsWith('/insights/')) {
    return { hw: true, hwPad: false, htmlJs: false }
  }

  // Fallback for 404 routes (which render .ph-head and no .hero)
  return { hw: false, hwPad: false, htmlJs: false }
}

/**
 * Ports the reference chrome scripts (mega-panel hover/keyboard/scrim/scroll,
 * header hide/solid scroll behavior, mobile drawer toggle + scroll lock)
 * verbatim with React cleanup on unmount / route navigation.
 */
export function useSiteChrome() {
  const pathname = usePathname()

  // Sync body classes (hw, hw-pad) and html.js per meta.json
  useLayoutEffect(() => {
    const { hw, hwPad, htmlJs } = resolveRouteClasses(pathname)
    const isUnknownNotFound = !hw && !document.querySelector('.hero') && !!document.querySelector('.ph-head')
    document.body.classList.toggle('hw', hw || isUnknownNotFound)
    document.body.classList.toggle('hw-pad', hwPad)
    document.documentElement.classList.toggle('js', htmlJs)
  }, [pathname])

  // Script 1 + Script 2 from docs/reference/*.html
  useEffect(() => {
    const hd = document.getElementById('hd')
    const sc = document.getElementById('sc')
    const mb = document.getElementById('mb')
    const dr = document.getElementById('dr')
    const mi = document.getElementById('mi')
    if (!hd || !sc || !mb || !dr || !mi) return

    const has = Array.from(document.querySelectorAll<HTMLElement>('.nav .has'))
    const plainLinks = Array.from(document.querySelectorAll<HTMLElement>('.nav > a'))
    const mq = window.matchMedia('(min-width:1024px)')
    let t: ReturnType<typeof setTimeout> | undefined

    function set(h: HTMLElement, o: boolean) {
      h.classList.toggle('open', o)
      h.firstElementChild?.setAttribute('aria-expanded', String(o))
    }
    function close() {
      has.forEach((h) => set(h, false))
      hd!.classList.remove('open')
      document.body.classList.remove('mm')
    }
    function open(h: HTMLElement) {
      has.forEach((x) => set(x, x === h))
      hd!.classList.add('open')
      document.body.classList.add('mm')
    }

    const cleanups: Array<() => void> = []

    has.forEach((h) => {
      const a = h.firstElementChild as HTMLElement | null
      if (!a) return

      const onEnter = () => {
        if (t !== undefined) clearTimeout(t)
        if (mq.matches) open(h)
      }
      const onLeave = () => {
        t = setTimeout(close, 200)
      }
      const onFocusOut = (e: FocusEvent) => {
        if (e.relatedTarget && !h.contains(e.relatedTarget as Node)) close()
      }
      const onAnchorKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault()
          open(h)
          h.querySelector<HTMLElement>('.pan a')?.focus()
        }
      }
      const onItemKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          close()
          a.focus()
        }
      }

      h.addEventListener('mouseenter', onEnter)
      h.addEventListener('mouseleave', onLeave)
      h.addEventListener('focusout', onFocusOut)
      a.addEventListener('keydown', onAnchorKeyDown)
      h.addEventListener('keydown', onItemKeyDown)

      cleanups.push(() => {
        h.removeEventListener('mouseenter', onEnter)
        h.removeEventListener('mouseleave', onLeave)
        h.removeEventListener('focusout', onFocusOut)
        a.removeEventListener('keydown', onAnchorKeyDown)
        h.removeEventListener('keydown', onItemKeyDown)
      })
    })

    plainLinks.forEach((a) => {
      a.addEventListener('mouseenter', close)
      cleanups.push(() => a.removeEventListener('mouseenter', close))
    })

    sc.addEventListener('click', close)
    cleanups.push(() => sc.removeEventListener('click', close))

    const onMenuScroll = () => {
      if (hd.classList.contains('open')) close()
    }
    window.addEventListener('scroll', onMenuScroll, { passive: true })
    cleanups.push(() => window.removeEventListener('scroll', onMenuScroll))

    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && hd.classList.contains('open')) {
        close()
      }
    }
    document.addEventListener('keydown', onGlobalKeyDown)
    cleanups.push(() => document.removeEventListener('keydown', onGlobalKeyDown))

    // Script 2: Header scroll + mobile drawer
    let last = 0
    const hero = document.querySelector<HTMLElement>('.hero')

    function onScroll() {
      const y = window.scrollY
      const limit = hero ? hero.offsetHeight - 140 : 200
      if (y > last && y > 160) {
        hd!.classList.add('hide')
      } else {
        hd!.classList.remove('hide')
      }
      if (y > limit || (y < last && y > 160)) {
        hd!.classList.add('solid')
      }
      if (y <= 60 || (y < limit && y <= last && y < 160)) {
        hd!.classList.remove('solid')
      }
      if (y <= limit && y <= 60) {
        hd!.classList.remove('solid')
      }
      last = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    cleanups.push(() => window.removeEventListener('scroll', onScroll))

    const onMenuClick = () => {
      const o = dr.classList.toggle('open')
      mb.setAttribute('aria-expanded', String(o))
      mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu')
      document.body.classList.toggle('lock', o)
      document.body.style.overflow = o ? 'hidden' : ''
      hd.classList.toggle('solid', o || window.scrollY > 140)
      mi.setAttribute('d', o ? 'M5 5l14 14M19 5 5 19' : 'M3 7h18M3 12h18M3 17h18')
    }

    mb.addEventListener('click', onMenuClick)
    cleanups.push(() => mb.removeEventListener('click', onMenuClick))

    return () => {
      if (t !== undefined) clearTimeout(t)
      cleanups.forEach((fn) => fn())
      close()
      dr.classList.remove('open')
      mb.setAttribute('aria-expanded', 'false')
      mb.setAttribute('aria-label', 'Open menu')
      document.body.classList.remove('lock')
      document.body.style.overflow = ''
      hd.classList.remove('hide', 'solid', 'open')
      mi.setAttribute('d', 'M3 7h18M3 12h18M3 17h18')
    }
  }, [pathname])
}

function resolveClickLocation(el: Element): string {
  if (el.closest('header#hd, #dr')) return 'header'
  if (el.closest('nav.actions')) return 'action_bar'
  if (el.closest('footer')) return 'footer'
  if (el.closest('.hero')) return 'hero'
  if (el.closest('.cta, .cta-card')) return 'cta_band'
  if (el.closest('.cside, .qside')) return 'contact'
  return 'inline'
}

function resolvePageType(pathname: string | null): string {
  if (!pathname || pathname === '/') return 'home'
  if (pathname.startsWith('/services')) return 'service'
  if (pathname.startsWith('/projects')) return 'project'
  if (pathname.startsWith('/equipment')) return 'equipment'
  if (pathname.startsWith('/about')) return 'about'
  if (pathname.startsWith('/insights')) return 'insights'
  if (pathname.startsWith('/locations')) return 'location'
  if (pathname.startsWith('/contact')) return 'contact'
  return 'other'
}

/**
 * Delegated consent-gated GA4 event tracking (SITE-PLAN.md §10, F12).
 * Zero DOM footprint so /parity/[page] structure and styles remain untouched.
 */
function useAnalyticsDelegation() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname?.startsWith('/parity/')) return
    const pageType = resolvePageType(pathname)
    const startedForms = new WeakSet<HTMLFormElement>()

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null
      if (!target) return

      const anchor = target.closest('a[href]') as HTMLAnchorElement | null
      if (anchor) {
        const href = anchor.getAttribute('href') || ''
        const location = resolveClickLocation(anchor)

        if (href.startsWith('tel:')) {
          trackEvent('call_click', { location, page_type: pageType })
          return
        }
        if (href.includes('wa.me')) {
          trackEvent('whatsapp_click', { location, page_type: pageType })
          return
        }
        if (href.startsWith('mailto:')) {
          trackEvent('email_click', { location })
          return
        }
        if (
          href.includes('/downloads/') ||
          anchor.hasAttribute('download') ||
          /\.pdf(\?|$)/i.test(href)
        ) {
          const fileName =
            anchor.textContent?.trim() || href.split('/').pop()?.split('?')[0] || 'document'
          trackEvent('file_download', { file_name: fileName })
          return
        }
        if (anchor.matches('.hero .btn, .cta .btn, .hq')) {
          const ctaId = anchor.matches('.hq')
            ? 'header_quote'
            : anchor.closest('.cta')
              ? 'ctaband_quote'
              : anchor.getAttribute('href')?.includes('equipment')
                ? 'hero_hire'
                : 'hero_quote'
          trackEvent('cta_click', { cta_id: ctaId })
          return
        }
      }

      const chip = target.closest('.chips button.chip, .chips a.chip') as HTMLElement | null
      if (chip) {
        trackEvent('filter_use', {
          filter: 'project_chip',
          value: chip.dataset.f || chip.textContent?.trim() || 'all',
        })
      }
    }

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as Element | null
      const form = target?.closest('form#cf, form#hf') as HTMLFormElement | null
      if (!form || startedForms.has(form)) return
      startedForms.add(form)
      const typeInput = form.querySelector<HTMLInputElement>('input[name="type"]:checked, input[name="type"]')
      trackEvent('form_start', { form_preset: typeInput?.value || 'project' })
    }

    const onChange = (e: Event) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement | null
      if (!target) return
      if (target.closest('form#pf')) {
        trackEvent('filter_use', { filter: target.name || target.id || 'project', value: target.value || 'all' })
      } else if (target.closest('form#ff')) {
        trackEvent('filter_use', { filter: target.id || 'insights', value: target.value || 'all' })
      }
    }

    const onSubmit = (e: Event) => {
      const form = (e.target as Element | null)?.closest('form#cf, form#hf') as HTMLFormElement | null
      if (!form) return
      // Run in microtask after form validation listeners mark invalid fields & reveal #sum
      queueMicrotask(() => {
        const sum = form.querySelector<HTMLElement>('#sum')
        if (sum && !sum.hidden) {
          const links = Array.from(sum.querySelectorAll<HTMLAnchorElement>('#sl a[href^="#"]'))
          const fields = links.map((a) => a.getAttribute('href')?.slice(1) || '').filter(Boolean)
          trackEvent('form_error', {
            error_count: fields.length,
            fields: fields.join(','),
          })
        }
      })
    }

    document.addEventListener('click', onClick)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('change', onChange)
    document.addEventListener('submit', onSubmit)

    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('change', onChange)
      document.removeEventListener('submit', onSubmit)
    }
  }, [pathname])
}

export function SiteChromeClient() {
  useSiteChrome()
  useAnalyticsDelegation()
  return null
}
