import { useEffect } from 'react'

const TACTILE_SELECTOR = [
  'button',
  '.btn-primary',
  '.btn-secondary',
  '.btn-outline',
  '.btn-line',
  '.cat-tab',
  '.tag-pill-btn',
  '.contact-tab-btn',
  '.jst-slot-btn',
  '.lang-btn',
  '.cinema-ctrl-btn',
  '.project-tag',
].join(', ')

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export function spawnPondRipple(target, clientX, clientY) {
  if (!target || prefersReducedMotion()) return
  target.classList.add('pond-host')

  const rect = target.getBoundingClientRect()
  const hasPoint = typeof clientX === 'number' && typeof clientY === 'number' && (clientX !== 0 || clientY !== 0)
  const x = hasPoint && rect.width > 0 ? clientX - rect.left : (rect.width || 80) / 2
  const y = hasPoint && rect.height > 0 ? clientY - rect.top : (rect.height || 36) / 2
  const diameter = Math.max(rect.width || 110, rect.height || 44) * 2.35

  const ripple = document.createElement('span')
  ripple.className = 'pond-ripple'
  ripple.setAttribute('aria-hidden', 'true')
  ripple.style.width = `${diameter}px`
  ripple.style.height = `${diameter}px`
  ripple.style.left = `${x - diameter / 2}px`
  ripple.style.top = `${y - diameter / 2}px`

  const outerRing = document.createElement('span')
  outerRing.className = 'pond-wave-outer'
  const innerRing = document.createElement('span')
  innerRing.className = 'pond-wave-inner'

  ripple.appendChild(outerRing)
  ripple.appendChild(innerRing)
  target.appendChild(ripple)

  const cleanup = () => {
    if (ripple.parentNode) {
      ripple.parentNode.removeChild(ripple)
    }
  }
  ripple.addEventListener('animationend', cleanup, { once: true })
  setTimeout(cleanup, 850)
}

export function usePondRipple() {
  useEffect(() => {
    const onPointerDown = (e) => {
      if (e.button && e.button !== 0) return
      const target = e.target && typeof e.target.closest === 'function' ? e.target.closest(TACTILE_SELECTOR) : null
      if (!target || target.hasAttribute('disabled')) return
      spawnPondRipple(target, e.clientX, e.clientY)
    }

    const onKeyDown = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      const target = e.target && typeof e.target.closest === 'function' ? e.target.closest(TACTILE_SELECTOR) : null
      if (!target || target.hasAttribute('disabled')) return
      spawnPondRipple(target, 0, 0)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])
}
