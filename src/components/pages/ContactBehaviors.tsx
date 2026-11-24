'use client'

import { useEffect } from 'react'
import { useFormEnhancements, usePointerPress } from '@/hooks/useFormEnhancements'

/**
 * Ports the contact page inline script from docs/reference/contact.html lines 183–231
 * verbatim with React cleanup, followed by usePointerPress + useFormEnhancements
 * (matching reference script order so query-param presets apply before forms.js runs).
 */
export function ContactBehaviors() {
  useEffect(() => {
    const f = document.getElementById('cf') as HTMLFormElement | null
    const sum = document.getElementById('sum') as HTMLElement | null
    const sl = document.getElementById('sl') as HTMLElement | null
    const sT = document.getElementById('st') as HTMLElement | null
    const sb = document.getElementById('sb') as HTMLButtonElement | null
    const ml = document.getElementById('ml') as HTMLElement | null
    const mh = document.getElementById('mh') as HTMLElement | null
    const dateEl = document.getElementById('start') as HTMLInputElement | null
    if (!f || !sum || !sl || !sT || !sb || !ml || !mh || !dateEl) return

    const d = new Date()
    const min =
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    dateEl.min = min

    const T = (): string => {
      const checked = f.querySelector<HTMLInputElement>('input[name=type]:checked')
      return checked ? checked.value : 'project'
    }

    const L: Record<string, [string, string]> = {
      project: ['Tell us about the project *', 'Size, what\u2019s there now, and what you want at the end.'],
      hire: ['Anything we should know about the site or work? (optional)', ''],
      consultation: ['What do you need help with? *', ''],
      other: ['Your message *', ''],
    }

    const show = () => {
      const t = T()
      f.querySelectorAll<HTMLElement>('[data-t]').forEach((w) => {
        if (w.hasAttribute('data-t-req')) return
        const on = (w.dataset.t || '').split(' ').indexOf(t) > -1
        w.hidden = !on
        w.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          'input,select,textarea',
        ).forEach((c) => {
          c.disabled = !on
        })
      })
      ml.textContent = L[t][0]
      mh.textContent = L[t][1]
      mh.hidden = !L[t][1]
      sb.textContent = t === 'hire' ? 'Send hire request' : 'Send enquiry'
      const r = document.querySelector<HTMLElement>('[data-t-req]')
      if (r) r.hidden = !(t === 'project' || t === 'hire')
    }

    const msgs: Record<string, string> = {
      project: 'Tell us a little about the project',
      consultation: 'Tell us what you need help with',
      other: 'Enter your message',
    }

    const V: Record<string, (v: string, t: string) => string> = {
      name: (v) => (v.trim().length < 2 ? 'Enter your name' : ''),
      phone: (v) => {
        const c = v.replace(/[\s-]/g, '')
        if (!c) return 'Enter a phone number we can reach you on'
        return /^(\+?254|0)[17]\d{8}$/.test(c) || /^\+\d{8,15}$/.test(c)
          ? ''
          : 'Enter a phone number like 0712 345 678 or +254 712 345 678'
      },
      email: (v) =>
        v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
          ? 'Enter an email address like name@example.com'
          : '',
      service: (v) => (v ? '' : 'Choose a service'),
      equipment: (v) => (v ? '' : 'Choose a machine'),
      start: (v) => (!v ? 'Choose a start date' : v < min ? 'Choose a start date today or later' : ''),
      dur: (v) => (v ? '' : 'Choose how long you need it'),
      location: (v, t) => ((t === 'project' || t === 'hire') && v.trim().length < 2 ? 'Enter the site location' : ''),
      message: (v, t) => (t !== 'hire' && v.trim().length < 10 ? msgs[t] : ''),
    }

    const getField = (id: string) =>
      document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null

    const setErr = (id: string, msg: string) => {
      const el = getField(id)
      if (!el) return msg
      const o = document.getElementById(id + '-e')
      if (o) o.remove()
      el.setAttribute('aria-invalid', String(!!msg))
      if (msg) {
        const s = document.createElement('span')
        s.className = 'err'
        s.id = id + '-e'
        s.textContent = 'Error: ' + msg
        el.parentNode?.appendChild(s)
      }
      return msg
    }

    const fileErr = () => ''
    const cleanups: Array<() => void> = []

    Object.keys(V).forEach((id) => {
      const el = getField(id)
      if (!el) return
      const onBlur = () => {
        if (window.__swPress) return
        if (!el.disabled) setErr(id, V[id](el.value, T()))
      }
      el.addEventListener('blur', onBlur)
      cleanups.push(() => el.removeEventListener('blur', onBlur))
    })

    /* signposts switch the enquiry type */
    document.querySelectorAll<HTMLElement>('[data-set-type]').forEach((b) => {
      const onClick = () => {
        const r = f.querySelector<HTMLInputElement>('input[name=type][value="' + b.dataset.setType + '"]')
        if (r) {
          r.checked = true
          show()
          f.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
          })
          r.focus({ preventScroll: true })
        }
      }
      b.addEventListener('click', onClick)
      cleanups.push(() => b.removeEventListener('click', onClick))
    })

    const cb = document.getElementById('consent') as HTMLInputElement | null
    if (cb) {
      const onConsent = () => cb.setAttribute('aria-invalid', 'false')
      cb.addEventListener('change', onConsent)
      cleanups.push(() => cb.removeEventListener('change', onConsent))
    }

    f.querySelectorAll<HTMLInputElement>('input[name=type]').forEach((r) => {
      r.addEventListener('change', show)
      cleanups.push(() => r.removeEventListener('change', show))
    })

    const onSubmit = (e: Event) => {
      const t = T()
      const errs: Array<[string, string]> = []
      Object.keys(V).forEach((id) => {
        const el = getField(id)
        if (!el || el.disabled) return
        const m = setErr(id, V[id](el.value, t))
        if (m) errs.push([id, m])
      })
      const filesEl = document.getElementById('files') as HTMLInputElement | null
      if (filesEl && !filesEl.disabled) {
        const fm = fileErr()
        if (fm) errs.push(['files', fm])
      }
      const cc = document.getElementById('consent') as HTMLInputElement | null
      if (cc) {
        cc.setAttribute('aria-invalid', String(!cc.checked))
        if (!cc.checked) errs.push(['consent', 'Tick the box to agree to how we use your details'])
      }
      if (errs.length) {
        e.preventDefault()
        sT.textContent = 'Please fix ' + errs.length + (errs.length === 1 ? ' thing' : ' things') + ' before sending'
        sl.innerHTML = ''
        errs.forEach((x) => {
          const li = document.createElement('li')
          const a = document.createElement('a')
          a.href = '#' + x[0]
          a.textContent = x[1]
          li.appendChild(a)
          sl.appendChild(li)
        })
        sum.hidden = false
        sum.focus()
      } else {
        sb.setAttribute('aria-busy', 'true')
      }
    }

    f.addEventListener('submit', onSubmit)
    cleanups.push(() => f.removeEventListener('submit', onSubmit))

    const q = new URLSearchParams(window.location.search)
    const pt = q.get('type')
    if (pt) {
      const r = f.querySelector<HTMLInputElement>('input[name=type][value="' + pt + '"]')
      if (r) r.checked = true
    }
    show()
    const qService = q.get('service')
    if (qService) {
      const s = document.getElementById('service') as HTMLSelectElement | null
      if (s) s.value = qService
    }
    const qEquip = q.get('equipment')
    if (qEquip) {
      const s2 = document.getElementById('equipment') as HTMLSelectElement | null
      if (s2) s2.value = qEquip
    }

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [])

  usePointerPress()
  useFormEnhancements()

  return null
}
