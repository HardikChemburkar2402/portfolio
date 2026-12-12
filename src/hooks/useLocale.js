import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'hc_portfolio_lang'

function parseUrlLang(search) {
  try {
    const params = new URLSearchParams(search || '')
    const raw = (params.get('lang') || '').trim().toLowerCase()
    if (raw === 'jp' || raw === 'ja') return 'jp'
    if (raw === 'en') return 'en'
  } catch {
    // ignore malformed search string
  }
  return null
}

function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'jp' || stored === 'en') return stored
  } catch {
    // private browsing or blocked storage
  }
  return null
}

function getInitialLang() {
  if (typeof window === 'undefined') return 'en'
  const fromUrl = parseUrlLang(window.location.search)
  if (fromUrl) return fromUrl
  const fromStorage = readStoredLang()
  if (fromStorage) return fromStorage
  return 'en'
}

export function useLocale() {
  const [lang, setLangState] = useState(getInitialLang)

  const syncDomAndUrl = useCallback((next) => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.mode = next
      document.documentElement.lang = next === 'jp' ? 'ja' : 'en'
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // ignore storage restrictions
      }
      try {
        const url = new URL(window.location.href)
        if (next === 'jp') {
          url.searchParams.set('lang', 'jp')
        } else {
          url.searchParams.delete('lang')
        }
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
      } catch {
        // ignore URL update issues in non-standard environments
      }
    }
  }, [])

  useEffect(() => {
    syncDomAndUrl(lang)
  }, [lang, syncDomAndUrl])

  const setLang = useCallback((next) => {
    const normalized = next === 'jp' || next === 'ja' ? 'jp' : 'en'
    setLangState(normalized)
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'jp' : 'en'))
  }, [])

  return { lang, setLang, toggleLang }
}
