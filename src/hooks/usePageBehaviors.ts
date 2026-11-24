'use client'

import { useEffect } from 'react'
import { useFormEnhancements, usePointerPress } from './useFormEnhancements'

declare global {
  interface Window {
    ENQUIRY_REF?: string
  }
}

/** Ports docs/reference/carousel.js verbatim with cleanup. */
export function useCardCarousel() {
  useEffect(() => {
    const cleanups: Array<() => void> = []
    document.querySelectorAll<HTMLElement>('.ins').forEach((sec) => {
      const t = sec.querySelector<HTMLElement>('.ins-track')
      const b = sec.querySelectorAll<HTMLButtonElement>('.ins-arr button')
      if (!t || b.length < 2) return
      const p = b[0]
      const n = b[1]
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const step = () => {
        const c = t.querySelector<HTMLElement>('.icard')
        return c ? c.getBoundingClientRect().width + 32 : 320
      }
      const upd = () => {
        p.disabled = t.scrollLeft <= 2
        n.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2
      }
      const onPrev = () => t.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' })
      const onNext = () => t.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' })
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'ArrowRight') {
          n.click()
          e.preventDefault()
        }
        if (e.key === 'ArrowLeft') {
          p.click()
          e.preventDefault()
        }
      }
      p.addEventListener('click', onPrev)
      n.addEventListener('click', onNext)
      t.addEventListener('scroll', upd, { passive: true })
      t.addEventListener('keydown', onKey)
      window.addEventListener('resize', upd)
      upd()
      cleanups.push(() => {
        p.removeEventListener('click', onPrev)
        n.removeEventListener('click', onNext)
        t.removeEventListener('scroll', upd)
        t.removeEventListener('keydown', onKey)
        window.removeEventListener('resize', upd)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])
}

/** Ports docs/reference/thank-you.html inline script. */
export function useThankYouBehavior(enquiryRef?: string | null) {
  useEffect(() => {
    const P = '+254 718 971 896'
    const C: Record<string, [string, string]> = {
      project: [
        'Thank you, we have your enquiry',
        'We\u2019ll look at the details and call or email you soon. If it\u2019s urgent, call us on ' + P + '.',
      ],
      hire: [
        'Thank you, we\u2019re checking availability',
        'We\u2019ll confirm whether the machine is free for your dates and send a price. For urgent hire, call ' + P + '.',
      ],
      consultation: [
        'Thank you, we\u2019ll be in touch to arrange a time',
        'We\u2019ll contact you to agree a time to talk through the project.',
      ],
      other: [
        'Thank you for getting in touch',
        'We\u2019ve received your message and will reply by email or phone.',
      ],
    }
    const raw = new URLSearchParams(window.location.search).get('type')
    const t = raw && C[raw] ? raw : 'other'
    const h = document.getElementById('ty-h')
    const l = document.getElementById('ty-l')
    if (h) {
      h.textContent = C[t][0]
      h.focus({ preventScroll: true })
    }
    if (l) l.textContent = C[t][1]
    const nextTitle = C[t][0] + ' | Shena Works'
    const applyTitle = () => {
      if (document.title !== nextTitle) document.title = nextTitle
    }
    applyTitle()
    const obs = new MutationObserver(applyTitle)
    obs.observe(document.head, { childList: true, subtree: true, characterData: true })
    const refVal = enquiryRef || window.ENQUIRY_REF
    if (refVal) {
      const rv = document.getElementById('ref-v')
      const refBox = document.getElementById('ref')
      if (rv) rv.textContent = refVal
      if (refBox) refBox.hidden = false
    }
    return () => {
      obs.disconnect()
    }
  }, [enquiryRef])
}

/** Ports docs/reference/insights.html inline script. */
export function useInsightsFilterBehavior() {
  useEffect(() => {
    const q = document.getElementById('q') as HTMLInputElement | null
    const cat = document.getElementById('cat') as HTMLSelectElement | null
    const cnt = document.getElementById('cnt')
    const em = document.getElementById('em')
    const promo = document.getElementById('promo')
    const clr = document.getElementById('clr')
    if (!q || !cat || !cnt || !em || !promo || !clr) return

    const cards = Array.from(document.querySelectorAll<HTMLElement>('#pg .pc'))
    const P = new URLSearchParams(window.location.search)
    q.value = P.get('q') || ''
    cat.value = P.get('category') || ''

    const run = () => {
      const t = q.value.trim().toLowerCase()
      const c = cat.value
      let n = 0
      const f = !t && !c
      cards.forEach((x, i) => {
        const ok = (!c || x.dataset.c === c) && (!t || (x.dataset.t || '').indexOf(t) > -1)
        x.hidden = !ok
        if (ok) n++
        x.classList.toggle('feat', f && i === 0)
      })
      promo.hidden = !f
      cnt.textContent = 'Showing ' + n + ' of ' + cards.length + ' articles'
      em.hidden = n > 0
      try {
        const p = new URLSearchParams()
        if (t) p.set('q', q.value.trim())
        if (c) p.set('category', c)
        window.history.replaceState(null, '', window.location.pathname + (p.toString() ? '?' + p : ''))
      } catch {
        // ignore
      }
    }

    const onClear = () => {
      q.value = ''
      cat.value = ''
      run()
      q.focus()
    }

    q.addEventListener('input', run)
    cat.addEventListener('change', run)
    clr.addEventListener('click', onClear)
    run()

    return () => {
      q.removeEventListener('input', run)
      cat.removeEventListener('change', run)
      clr.removeEventListener('click', onClear)
    }
  }, [])
}

/** Ports docs/reference/insights-article.html inline script. */
export function useArticleShareBehavior() {
  useEffect(() => {
    const cp = document.getElementById('cp')
    const cs = document.getElementById('cs')
    const wa = document.getElementById('wa') as HTMLAnchorElement | null
    const h1 = document.querySelector('h1')
    if (wa && h1) {
      wa.href = 'https://wa.me/?text=' + encodeURIComponent((h1.textContent || '') + ' ' + window.location.href)
    }
    if (!cp || !cs) return

    let timer: ReturnType<typeof setTimeout> | undefined
    const onClick = () => {
      const ok = () => {
        cs.textContent = 'Link copied'
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
          cs.textContent = ''
        }, 3000)
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(ok, () => {
          cs.textContent = 'Copy failed'
        })
      } else {
        const t = document.createElement('textarea')
        t.value = window.location.href
        document.body.appendChild(t)
        t.select()
        try {
          document.execCommand('copy')
          ok()
        } catch {
          cs.textContent = 'Copy failed'
        }
        t.remove()
      }
    }
    cp.addEventListener('click', onClick)
    return () => {
      cp.removeEventListener('click', onClick)
      if (timer) clearTimeout(timer)
    }
  }, [])
}

/**
 * Ports inline #cf validation scripts from:
 * - credentials-and-safety.html (mode='credentials')
 * - road-construction-and-earthworks.html (mode='service')
 */
export function useInlineContactFormBehavior(mode: 'credentials' | 'service') {
  useEffect(() => {
    const f = document.getElementById('cf') as HTMLFormElement | null
    const sum = document.getElementById('sum')
    const sl = document.getElementById('sl')
    const sT = document.getElementById('st')
    const sb = document.getElementById('sb')
    if (!f || !sum || !sl || !sT || !sb) return

    const V: Record<string, (v: string) => string> =
      mode === 'credentials'
        ? {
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
            message: (v) => (v.trim().length < 10 ? 'Tell us what you need help with' : ''),
          }
        : {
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
            location: (v) => (v.trim().length < 2 ? 'Enter the site location' : ''),
            message: (v) => (v.trim().length < 10 ? 'Tell us a little about the project' : ''),
          }

    const setErr = (id: string, msg: string) => {
      const el = document.getElementById(id)
      const o = document.getElementById(id + '-e')
      if (o) o.remove()
      if (!el) return msg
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

    const cleanups: Array<() => void> = []

    Object.keys(V).forEach((id) => {
      const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
      if (!el) return
      const onBlur = () => {
        if (window.__swPress) return
        setErr(id, V[id](el.value))
      }
      el.addEventListener('blur', onBlur)
      cleanups.push(() => el.removeEventListener('blur', onBlur))
    })

    const onSubmit = (e: Event) => {
      const errs: Array<[string, string]> = []
      Object.keys(V).forEach((id) => {
        const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
        const m = setErr(id, V[id](el ? el.value : ''))
        if (m) errs.push([id, m])
      })
      const consent = document.getElementById('consent') as HTMLInputElement | null
      if (consent && !consent.checked) {
        errs.push(['consent', 'Tick the box to agree to how we use your details'])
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

    return () => cleanups.forEach((fn) => fn())
  }, [mode])

  usePointerPress()
  useFormEnhancements()
}

/** Ports docs/reference/projects.html inline script. */
export function useProjectsFilterBehavior() {
  useEffect(() => {
    const $ = (i: string) => document.getElementById(i)
    const tog = $('ft')
    const pf = $('pf') as HTMLFormElement | null
    const badge = $('fn')
    const done = $('fdone')
    const clr = $('fclr')
    const clr2 = $('clr2')
    const cnt = $('cnt')
    const em = $('em')
    const more = $('more')
    const loc = $('floc') as HTMLSelectElement | null
    const flocW = $('floc-w')
    const pgEl = $('pg')
    if (!tog || !pf || !badge || !done || !clr || !clr2 || !cnt || !em || !more || !loc || !flocW || !pgEl) return

    const cards = Array.from(document.querySelectorAll<HTMLElement>('#pg .pcard'))
    const PAGE = 9
    let shown = PAGE

    const locs: string[] = []
    cards.forEach((c) => {
      const v = c.dataset.c
      if (v && locs.indexOf(v) < 0) locs.push(v)
    })
    const addedOptions: HTMLOptionElement[] = []
    if (locs.length > 1) {
      locs.forEach((v) => {
        const o = document.createElement('option')
        o.value = o.textContent = v
        loc.appendChild(o)
        addedOptions.push(o)
      })
    } else {
      flocW.hidden = true
      pf.classList.add('no-loc')
    }

    const boxes = Array.from(pf.querySelectorAll<HTMLInputElement>('input[type=checkbox]'))
    const q = new URLSearchParams(window.location.search)
    boxes.forEach((b) => {
      if (q.getAll(b.name).indexOf(b.value) > -1) b.checked = true
    })
    const qLoc = q.get('location')
    if (qLoc) loc.value = qLoc

    const vals = (n: string) => boxes.filter((b) => b.name === n && b.checked).map((b) => b.value)
    const has = (card: HTMLElement, attr: string, list: string[]) => {
      const t = (card.dataset[attr] || '').split(' ')
      return list.some((v) => t.indexOf(v) > -1)
    }

    const run = (resetPage: boolean) => {
      if (resetPage) shown = PAGE
      const sec = vals('sector')
      const svc = vals('service')
      const l = loc.value
      let total = 0
      let vis = 0
      cards.forEach((c) => {
        const ok = (!sec.length || has(c, 'k', sec)) && (!svc.length || has(c, 's', svc)) && (!l || c.dataset.c === l)
        if (ok) {
          total++
          c.hidden = total > shown
          if (!c.hidden) vis++
        } else {
          c.hidden = true
        }
      })
      const active = sec.length + svc.length + (l ? 1 : 0)
      badge.hidden = !active
      badge.textContent = String(active)
      clr.hidden = !active
      done.textContent = total ? 'Show ' + total + (total === 1 ? ' project' : ' projects') : 'No projects'
      cnt.textContent = active
        ? 'Showing ' + vis + ' of ' + cards.length + ' projects'
        : 'Showing ' + vis + (vis === 1 ? ' project' : ' projects')
      em.hidden = total > 0
      more.hidden = total <= shown
      try {
        const p = new URLSearchParams()
        sec.forEach((v) => p.append('sector', v))
        svc.forEach((v) => p.append('service', v))
        if (l) p.set('location', l)
        window.history.replaceState(null, '', window.location.pathname + (p.toString() ? '?' + p : ''))
      } catch {
        // ignore
      }
    }

    const open = (o: boolean) => {
      pf.classList.toggle('open', o)
      tog.setAttribute('aria-expanded', String(o))
    }

    const onTog = () => open(!pf.classList.contains('open'))
    const onDone = () => {
      open(false)
      tog.focus()
      pgEl.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pf.classList.contains('open')) {
        open(false)
        tog.focus()
      }
    }
    const onChange = () => run(true)
    const onSubmit = (e: Event) => {
      e.preventDefault()
      run(true)
    }
    const reset = () => {
      boxes.forEach((b) => {
        b.checked = false
      })
      loc.value = ''
      run(true)
    }
    const onMore = () => {
      shown += PAGE
      const before = document.querySelectorAll('#pg .pcard:not([hidden])').length
      run(false)
      const first = Array.from(document.querySelectorAll<HTMLElement>('#pg .pcard')).filter((c) => !c.hidden)[before]
      if (first) {
        const a = first.querySelector<HTMLElement>('a')
        if (a) a.focus({ preventScroll: false })
      }
    }

    tog.addEventListener('click', onTog)
    done.addEventListener('click', onDone)
    pf.addEventListener('keydown', onKey)
    pf.addEventListener('change', onChange)
    pf.addEventListener('submit', onSubmit)
    clr.addEventListener('click', reset)
    clr2.addEventListener('click', reset)
    more.addEventListener('click', onMore)

    if (vals('sector').length + vals('service').length || loc.value) open(true)
    run(true)

    return () => {
      tog.removeEventListener('click', onTog)
      done.removeEventListener('click', onDone)
      pf.removeEventListener('keydown', onKey)
      pf.removeEventListener('change', onChange)
      pf.removeEventListener('submit', onSubmit)
      clr.removeEventListener('click', reset)
      clr2.removeEventListener('click', reset)
      more.removeEventListener('click', onMore)
      addedOptions.forEach((o) => o.remove())
    }
  }, [])
}

/** Ports docs/reference/the-black-perch-lounge.html gallery + share script + carousel.js. */
export function useProjectGalleryBehavior() {
  useEffect(() => {
    const frame = document.querySelector<HTMLElement>('.gx-frame')
    const tr = document.getElementById('gxt')
    const prev = document.getElementById('gxp')
    const next = document.getElementById('gxn')
    const prog = document.getElementById('gxg')
    const cap = document.getElementById('gxc')
    if (!frame || !tr || !prev || !next || !prog || !cap) return

    const orig = Array.from(tr.children) as HTMLElement[]
    const n = orig.length
    if (!n) return
    const caps = orig.map((s) => s.querySelector('figcaption')?.textContent || '')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const clone = (s: HTMLElement) => {
      const c = s.cloneNode(true) as HTMLElement
      c.classList.remove('on')
      c.setAttribute('aria-hidden', 'true')
      c.querySelectorAll('img').forEach((i) => i.setAttribute('loading', 'lazy'))
      return c
    }

    const pre = orig.map(clone)
    const post = orig.map(clone)
    pre.forEach((c) => tr.insertBefore(c, orig[0]))
    post.forEach((c) => tr.appendChild(c))

    const slides = Array.from(tr.children) as HTMLElement[]
    let idx = n
    let busy = false
    let swallow: ReturnType<typeof setTimeout> | undefined

    const pad = (i: number) => (i < 9 ? '0' : '') + (i + 1)
    const mark = () => {
      slides.forEach((s, k) => {
        s.classList.toggle('on', k === idx)
        s.classList.toggle('pv', k === idx - 1)
        s.classList.toggle('nx', k === idx + 1)
      })
      const r = ((idx % n) + n) % n
      prog.innerHTML = pad(r) + '<span class="sl">/</span>' + pad(n - 1)
      cap.textContent = caps[r]
    }
    const place = (animate: boolean) => {
      const a = slides[idx]
      if (!a) return
      const x = frame.clientWidth / 2 - (a.offsetLeft + a.offsetWidth / 2)
      if (!animate || reduce) tr.classList.add('gx-nojump')
      tr.style.transform = 'translateX(' + x + 'px)'
      if (!animate || reduce) {
        void tr.offsetWidth
        tr.classList.remove('gx-nojump')
      }
    }
    const settle = () => {
      if (idx < n || idx >= 2 * n) {
        idx += idx < n ? n : -n
        tr.classList.add('gx-nojump')
        mark()
        place(false)
        void tr.offsetWidth
        tr.classList.remove('gx-nojump')
      }
      busy = false
    }
    const go = (d: number) => {
      if (busy) return
      busy = true
      idx += d
      mark()
      place(true)
      if (swallow) clearTimeout(swallow)
      swallow = setTimeout(settle, reduce ? 0 : 580)
    }

    const cleanups: Array<() => void> = []
    const onPrev = () => go(-1)
    const onNext = () => go(1)
    prev.addEventListener('click', onPrev)
    next.addEventListener('click', onNext)
    cleanups.push(() => {
      prev.removeEventListener('click', onPrev)
      next.removeEventListener('click', onNext)
    })

    slides.forEach((s, k) => {
      const onSlide = () => {
        if (k === idx - 1) go(-1)
        else if (k === idx + 1) go(1)
      }
      s.addEventListener('click', onSlide)
      cleanups.push(() => s.removeEventListener('click', onSlide))
    })

    ;(tr.parentNode as HTMLElement | null)?.setAttribute('tabindex', '0')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        go(1)
        e.preventDefault()
      }
      if (e.key === 'ArrowLeft') {
        go(-1)
        e.preventDefault()
      }
    }
    frame.addEventListener('keydown', onKey)
    cleanups.push(() => frame.removeEventListener('keydown', onKey))

    let sx: number | null = null
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element | null)?.closest('.gx-btn')) return
      sx = e.clientX
    }
    const onUp = (e: PointerEvent) => {
      if (sx === null) return
      const dx = e.clientX - sx
      sx = null
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
    }
    const onCancel = () => {
      sx = null
    }
    const onResize = () => place(false)
    const onLoad = () => place(false)

    frame.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onLoad)

    cleanups.push(() => {
      frame.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onLoad)
    })

    mark()
    place(false)

    /* share links use this page's address */
    const u = encodeURIComponent(window.location.href)
    const ti = encodeURIComponent(document.querySelector('h1')?.textContent || '')
    const wa = document.getElementById('sh-wa') as HTMLAnchorElement | null
    const fb = document.getElementById('sh-fb') as HTMLAnchorElement | null
    const li = document.getElementById('sh-li') as HTMLAnchorElement | null
    if (wa) wa.href = 'https://wa.me/?text=' + ti + '%20' + u
    if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + u
    if (li) li.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + u

    return () => {
      if (swallow) clearTimeout(swallow)
      cleanups.forEach((fn) => fn())
      pre.forEach((c) => c.remove())
      post.forEach((c) => c.remove())
      tr.style.transform = ''
    }
  }, [])

  useCardCarousel()
}

/** Ports the shared #hf hire form script from equipment*.html. */
export function useHireFormBehavior() {
  useEffect(() => {
    const f = document.getElementById('hf') as HTMLFormElement | null
    const sum = document.getElementById('sum')
    const sl = document.getElementById('sl')
    const st = document.getElementById('start') as HTMLInputElement | null
    if (!f || !sum || !sl || !st) return

    const t = new Date()
    st.min =
      t.getFullYear() +
      '-' +
      String(t.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(t.getDate()).padStart(2, '0')

    const rules: Array<[string, (v: string) => boolean, string]> = [
      ['name', (v) => v.trim().length >= 2, 'Enter your name'],
      [
        'phone',
        (v) => {
          const c = v.replace(/[\s-]/g, '')
          return /^(\+?254|0)[17]\d{8}$/.test(c) || /^\+\d{8,15}$/.test(c)
        },
        'Enter a phone number we can call or WhatsApp',
      ],
      ['email', (v) => !v || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), 'Enter a valid email address'],
      ['equipment', (v) => !!v, 'Choose a machine or type'],
      ['location', (v) => v.trim().length >= 2, 'Enter the site location'],
      ['start', (v) => !!v && v >= st.min, 'Choose a start date, today or later'],
      ['dur', (v) => !!v, 'Choose how long you need it'],
    ]

    const chk = (id: string, ok: (v: string) => boolean, msg: string) => {
      const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null
      const old = document.getElementById(id + '-e')
      if (old) old.remove()
      if (!el) return false
      const bad = !ok(el.value)
      el.setAttribute('aria-invalid', String(bad))
      if (bad) {
        const s = document.createElement('span')
        s.className = 'err'
        s.id = id + '-e'
        s.textContent = 'Error: ' + msg
        el.parentNode?.appendChild(s)
      }
      return bad
    }

    const cleanups: Array<() => void> = []

    rules.forEach((r) => {
      const el = document.getElementById(r[0])
      if (!el) return
      const onBlur = () => {
        if (window.__swPress) return
        chk(r[0], r[1], r[2])
      }
      el.addEventListener('blur', onBlur)
      cleanups.push(() => el.removeEventListener('blur', onBlur))
    })

    const onSubmit = (e: Event) => {
      const errs: Array<[string, string]> = []
      rules.forEach((r) => {
        if (chk(r[0], r[1], r[2])) errs.push([r[0], r[2]])
      })
      const c = document.getElementById('consent') as HTMLInputElement | null
      if (c && !c.checked) errs.push(['consent', 'Tick the box to agree to the privacy notice'])
      if (errs.length) {
        e.preventDefault()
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
      }
    }

    f.addEventListener('submit', onSubmit)
    cleanups.push(() => f.removeEventListener('submit', onSubmit))

    return () => cleanups.forEach((fn) => fn())
  }, [])

  usePointerPress()
  useFormEnhancements()
}

/** Ports docs/reference/equipment-crawler-excavator.html gallery script 2. */
export function useMachineGalleryBehavior() {
  useEffect(() => {
    const tr = document.getElementById('gt')
    const gc = document.getElementById('gc')
    const gp = document.getElementById('gp')
    const gn = document.getElementById('gn')
    const gal = document.getElementById('gal')
    if (!tr || !gc || !gp || !gn || !gal) return
    const n = tr.children.length
    if (!n) return

    const cur = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth))
    const go = (i: number) => {
      const clamped = Math.max(0, Math.min(n - 1, i))
      tr.scrollTo({ left: clamped * tr.clientWidth, behavior: 'smooth' })
    }
    const onPrev = () => go(cur() - 1)
    const onNext = () => go(cur() + 1)
    const onScroll = () => {
      gc.textContent = cur() + 1 + ' / ' + n
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        go(cur() + 1)
        e.preventDefault()
      }
      if (e.key === 'ArrowLeft') {
        go(cur() - 1)
        e.preventDefault()
      }
    }

    gp.addEventListener('click', onPrev)
    gn.addEventListener('click', onNext)
    tr.addEventListener('scroll', onScroll, { passive: true })
    gal.addEventListener('keydown', onKey)

    return () => {
      gp.removeEventListener('click', onPrev)
      gn.removeEventListener('click', onNext)
      tr.removeEventListener('scroll', onScroll)
      gal.removeEventListener('keydown', onKey)
    }
  }, [])
}
