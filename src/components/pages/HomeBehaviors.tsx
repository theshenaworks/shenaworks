'use client'

import { useEffect } from 'react'

/**
 * Ports the two inline Home page scripts from docs/reference/index.html:
 * 1) Pinned statement scroll wipe (.stmt-run / .stmt-layer.l2 --p)
 * 2) Project filter chips (.chip / #pgrid .card / #pcount)
 * 3) Recent Insights carousel (#in-t / #in-p / #in-n)
 */
export function HomeBehaviors() {
  useEffect(() => {
    const cleanups: Array<() => void> = []

    const rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches

    /* 1) Pinned statement: second line wipes in as you scroll */
    const run = document.querySelector<HTMLElement>('.stmt-run')
    const l2 = document.querySelector<HTMLElement>('.stmt-layer.l2')
    if (run && l2) {
      const stmt = () => {
        const r = run.getBoundingClientRect()
        const t = -r.top / Math.max(1, r.height - window.innerHeight)
        l2.style.setProperty('--p', String(Math.min(1, Math.max(0, (t - 0.3) / 0.3))))
      }
      if (!rm) {
        window.addEventListener('scroll', stmt, { passive: true })
        stmt()
        cleanups.push(() => window.removeEventListener('scroll', stmt))
      }
    }

    /* 2) Project filter chips */
    const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('.chip'))
    const cards = Array.from(document.querySelectorAll<HTMLElement>('#pgrid .card'))
    const pc = document.getElementById('pcount')

    chips.forEach((c) => {
      const f = c.dataset.f || 'all'
      if (f !== 'all' && !document.querySelector('#pgrid [data-t~="' + f + '"]')) {
        c.hidden = true
      }
      const onClick = () => {
        chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)))
        let n = 0
        cards.forEach((k) => {
          const tags = (k.dataset.t || '').split(' ')
          const show = f === 'all' || tags.indexOf(f) > -1
          k.hidden = !show
          if (show) n++
        })
        if (pc) pc.textContent = n + ' project' + (n === 1 ? '' : 's') + ' shown'
      }
      c.addEventListener('click', onClick)
      cleanups.push(() => c.removeEventListener('click', onClick))
    })

    /* 3) Recent Insights carousel */
    const t = document.getElementById('in-t')
    const p = document.getElementById('in-p') as HTMLButtonElement | null
    const n = document.getElementById('in-n') as HTMLButtonElement | null
    if (t && p && n) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const step = () => {
        const c = t.querySelector<HTMLElement>('.icard')
        return c ? c.getBoundingClientRect().width + 32 : 320
      }
      const upd = () => {
        p.disabled = t.scrollLeft <= 2
        n.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2
      }
      const onPrev = () => {
        t.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' })
      }
      const onNext = () => {
        t.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' })
      }
      const onKeyDown = (e: KeyboardEvent) => {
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
      t.addEventListener('keydown', onKeyDown)
      window.addEventListener('resize', upd)
      upd()

      cleanups.push(() => {
        p.removeEventListener('click', onPrev)
        n.removeEventListener('click', onNext)
        t.removeEventListener('scroll', upd)
        t.removeEventListener('keydown', onKeyDown)
        window.removeEventListener('resize', upd)
      })
    }

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [])

  return null
}
