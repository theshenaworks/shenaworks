'use client'

import React, { useEffect, useId, useRef, useState } from 'react'

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      callback?: (token: string) => void
      'expired-callback'?: () => void
      'error-callback'?: () => void
      theme?: 'light' | 'dark' | 'auto'
    },
  ) => string
  remove?: (widgetId: string) => void
  reset?: (widgetId: string) => void
}

function getTurnstile(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile
}

export interface LiveFormNoscriptProps {
  parityMode?: boolean
  phoneDisplay?: string
  phoneHref?: string
  whatsappHref?: string
  email?: string
}

/**
 * D-03: Every live enquiry form renders a <noscript> fallback above the form
 * with tel:, WhatsApp, and email links. Omitted in parityMode to keep
 * /parity/[page] DOM 100% byte-identical to docs/reference/*.html.
 */
export function LiveFormNoscript({
  parityMode = false,
  phoneDisplay = '+254 718 971 896',
  phoneHref = 'tel:+254718971896',
  whatsappHref = 'https://wa.me/254718971896?text=Hello%20Shena%20Works%2C%20I%20would%20like%20to%20request%20a%20quote.',
  email = 'shenaworksltd@gmail.com',
}: LiveFormNoscriptProps) {
  if (parityMode) return null

  return (
    <noscript>
      <div
        role="note"
        style={{
          padding: '16px 20px',
          marginBottom: '24px',
          borderLeft: '4px solid var(--accent, #022460)',
          background: 'var(--g100, #ebebea)',
          color: 'var(--ink-900, #2e2a25)',
        }}
      >
        <p style={{ margin: 0 }}>
          This form needs JavaScript to check you are not a robot. Please call{' '}
          <a href={phoneHref}>{phoneDisplay}</a>,{' '}
          <a href={whatsappHref} target="_blank" rel="noopener">
            WhatsApp us
          </a>{' '}
          or email <a href={`mailto:${email}`}>{email}</a> instead.
        </p>
      </div>
    </noscript>
  )
}

export interface LiveFormTurnstileProps {
  parityMode?: boolean
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-api-script'
const TEST_SITE_KEY = '1x00000000000000000000AA'

/**
 * Renders Cloudflare Turnstile anti-spam verification inside live enquiry forms
 * (BUILD-GUIDE.md 7, F6, D-03). Omitted in parityMode so /parity/[page] matches
 * docs/reference/*.html with zero DOM or pixel diff.
 */
export function LiveFormTurnstile({ parityMode = false }: LiveFormTurnstileProps) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
  const isRealSiteKey = Boolean(siteKey) && siteKey !== TEST_SITE_KEY
  const [token, setToken] = useState<string>(isRealSiteKey ? '' : 'managed-pass')
  const containerRef = useRef<HTMLDivElement | null>(null)
  const widgetIdRef = useRef<string | null>(null)
  const fieldId = useId()

  useEffect(() => {
    if (parityMode || !isRealSiteKey || !containerRef.current) return

    let cancelled = false

    const mountWidget = () => {
      const api = getTurnstile()
      if (cancelled || !containerRef.current || !api) return
      if (widgetIdRef.current) return
      widgetIdRef.current = api.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'light',
        callback: (t: string) => setToken(t),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      })
    }

    if (getTurnstile()) {
      mountWidget()
    } else {
      let script = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null
      if (!script) {
        script = document.createElement('script')
        script.id = TURNSTILE_SCRIPT_ID
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        script.async = true
        script.defer = true
        document.head.appendChild(script)
      }
      script.addEventListener('load', mountWidget)
      return () => {
        cancelled = true
        script?.removeEventListener('load', mountWidget)
        const api = getTurnstile()
        if (widgetIdRef.current && api?.remove) {
          try {
            api.remove(widgetIdRef.current)
          } catch {
            // ignore cleanup errors
          }
          widgetIdRef.current = null
        }
      }
    }

    return () => {
      cancelled = true
      const api = getTurnstile()
      if (widgetIdRef.current && api?.remove) {
        try {
          api.remove(widgetIdRef.current)
        } catch {
          // ignore cleanup errors
        }
        widgetIdRef.current = null
      }
    }
  }, [parityMode, isRealSiteKey, siteKey])

  if (parityMode) return null

  return (
    <div className="turnstile-wrap" data-testid="turnstile-widget">
      {isRealSiteKey ? (
        <div ref={containerRef} id={fieldId} />
      ) : (
        <input type="hidden" name="cf-turnstile-response" value={token} />
      )}
    </div>
  )
}
