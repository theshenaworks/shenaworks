'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    __swPress?: boolean
  }
}

/**
 * Ports the shared window.__swPress pointer listener from docs/reference/*.html
 * so blur validation skips while the user is clicking a button/radio/checkbox/link.
 */
export function usePointerPress() {
  useEffect(() => {
    window.__swPress = false
    const onDown = (e: Event) => {
      const target = e.target as Element | null
      window.__swPress = !!(
        target?.closest &&
        target.closest('button,input[type=checkbox],input[type=radio],input[type=submit],label,a,select,summary')
      )
    }
    const onUp = () => {
      window.setTimeout(() => {
        window.__swPress = false
      }, 0)
    }
    document.addEventListener('pointerdown', onDown, true)
    document.addEventListener('pointerup', onUp, true)
    document.addEventListener('pointercancel', onUp, true)
    return () => {
      document.removeEventListener('pointerdown', onDown, true)
      document.removeEventListener('pointerup', onUp, true)
      document.removeEventListener('pointercancel', onUp, true)
      window.__swPress = false
    }
  }, [])
}

/**
 * Ports docs/reference/forms.js line for line with React cleanup:
 * - textareas grow with their content (min 104px)
 * - empty <select>s toggle .is-empty
 * - file picker (#fp, #files, #fl, #fstat): add, remove, drag & drop, 3 files max, 10 MB each, PDF/JPG/PNG/WEBP
 */
export function useFormEnhancements() {
  useEffect(() => {
    const cleanups: Array<() => void> = []

    /* textareas grow; empty selects look like placeholders */
    document.querySelectorAll<HTMLTextAreaElement>('form.f textarea').forEach((ta) => {
      const grow = () => {
        ta.style.height = 'auto'
        ta.style.height = Math.max(104, ta.scrollHeight) + 'px'
      }
      ta.addEventListener('input', grow)
      grow()
      cleanups.push(() => ta.removeEventListener('input', grow))
    })

    document.querySelectorAll<HTMLSelectElement>('form.f select').forEach((sel) => {
      const e = () => {
        sel.classList.toggle('is-empty', !sel.value)
      }
      sel.addEventListener('change', e)
      e()
      cleanups.push(() => sel.removeEventListener('change', e))
    })

    /* file picker */
    const fi = document.getElementById('files') as HTMLInputElement | null
    const fL = document.getElementById('fl')
    const fP = document.getElementById('fp')
    const fS = document.getElementById('fstat')

    if (fi && fL && fP) {
      const picked: File[] = []
      const OKX = /\.(pdf|jpe?g|png|webp)$/i
      const MAXB = 10485760
      const MAXN = 3
      const ICON =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>'
      const XICON = '<svg class="ic" viewBox="0 0 14 14" aria-hidden="true"><use href="#close-sm"/></svg>'

      const sz = (n: number) =>
        n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB'
      const say = (t: string) => {
        if (fS) fS.textContent = t
      }
      const fmsg = (m: string) => {
        const o = document.getElementById('files-e')
        if (o) o.remove()
        if (m) {
          const e = document.createElement('span')
          e.className = 'err'
          e.id = 'files-e'
          e.textContent = 'Error: ' + m
          fP.appendChild(e)
        }
      }
      const sync = () => {
        const dt = new DataTransfer()
        picked.forEach((x) => dt.items.add(x))
        fi.files = dt.files
      }
      const draw = () => {
        fL.innerHTML = ''
        picked.forEach((x, i) => {
          const li = document.createElement('li')
          li.innerHTML = ICON + '<span class="fn"></span><span class="fs"></span><button type="button" class="fx">' + XICON + '</button>'
          const fnEl = li.querySelector('.fn')
          const fsEl = li.querySelector('.fs')
          if (fnEl) fnEl.textContent = x.name
          if (fsEl) fsEl.textContent = sz(x.size)
          const b = li.querySelector<HTMLButtonElement>('.fx')
          if (b) {
            b.setAttribute('aria-label', 'Remove ' + x.name)
            b.addEventListener('click', () => {
              picked.splice(i, 1)
              sync()
              fmsg('')
              draw()
              say('Removed ' + x.name + '. ' + picked.length + (picked.length === 1 ? ' file' : ' files') + ' attached.')
              const nextFocus = (fL.querySelector<HTMLElement>('.fx') || fi.nextElementSibling) as HTMLElement | null
              nextFocus?.focus()
            })
          }
          fL.appendChild(li)
        })
      }
      const addFiles = (list: FileList | null) => {
        if (!list) return
        const arr = Array.from(list)
        const msgs: string[] = []
        arr.forEach((x) => {
          if (picked.some((p) => p.name === x.name && p.size === x.size)) return
          if (!OKX.test(x.name)) {
            msgs.push(x.name + ' must be a PDF, JPG, PNG or WEBP')
            return
          }
          if (x.size > MAXB) {
            msgs.push(x.name + ' is larger than 10 MB')
            return
          }
          if (picked.length >= MAXN) {
            msgs.push('You can attach up to 3 files')
            return
          }
          picked.push(x)
        })
        sync()
        fmsg(msgs[0] || '')
        draw()
        say(picked.length + (picked.length === 1 ? ' file' : ' files') + ' attached.')
      }

      const onChange = () => addFiles(fi.files)
      const onDragOver = (e: Event) => {
        e.preventDefault()
        fP.classList.add('drag')
      }
      const onDragLeave = (e: Event) => {
        e.preventDefault()
        fP.classList.remove('drag')
      }
      const onDrop = (e: DragEvent) => {
        e.preventDefault()
        fP.classList.remove('drag')
        if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files)
      }

      fi.addEventListener('change', onChange)
      fP.addEventListener('dragenter', onDragOver)
      fP.addEventListener('dragover', onDragOver)
      fP.addEventListener('dragleave', onDragLeave)
      fP.addEventListener('drop', onDrop)

      cleanups.push(() => {
        fi.removeEventListener('change', onChange)
        fP.removeEventListener('dragenter', onDragOver)
        fP.removeEventListener('dragover', onDragOver)
        fP.removeEventListener('dragleave', onDragLeave)
        fP.removeEventListener('drop', onDrop)
      })
    }

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [])
}
