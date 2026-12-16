import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'hc_portfolio_lang'

function parseUrlLang(search) {
  try {
    const params = new URLSearchParams(search || '')
    if (!params.has('lang')) return null
    const raw = (params.get('lang') || '').trim().toLowerCase()
    if (raw === 'jp' || raw === 'ja') return 'jp'
    return 'en'
  } catch {
    return null
  }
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

const EN_TITLE = 'Hardik Chemburkar — AI / ML Engineer & Data Scientist | Official Portfolio'
const JP_TITLE = 'ハーディク・チェンブルカル (Hardik Chemburkar) — AI・MLエンジニア・データサイエンティスト 公式ポートフォリオ'

function isJpPath(pathname) {
  return /(^|\/)jp\/?$/i.test(pathname || '')
}

function getInitialLang(initialLang) {
  if (typeof window === 'undefined') {
    return initialLang === 'jp' || initialLang === 'ja' ? 'jp' : 'en'
  }
  const fromUrl = parseUrlLang(window.location.search)
  if (fromUrl) return fromUrl
  if (isJpPath(window.location.pathname)) return 'jp'
  if (initialLang === 'jp' || initialLang === 'en') return initialLang
  const fromStorage = readStoredLang()
  if (fromStorage) return fromStorage
  return 'en'
}

export function useLocale(initialLang) {
  const [lang, setLangState] = useState(() => getInitialLang(initialLang))

  const syncDomAndUrl = useCallback((next) => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.mode = next
      document.documentElement.lang = next === 'jp' ? 'ja' : 'en'
      document.title = next === 'jp' ? JP_TITLE : EN_TITLE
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
          if (!isJpPath(url.pathname)) {
            url.searchParams.set('lang', 'jp')
          } else {
            url.searchParams.delete('lang')
          }
        } else {
          if (isJpPath(url.pathname)) {
            url.pathname = url.pathname.replace(/\/jp\/?$/i, '/') || '/'
          }
          url.searchParams.delete('lang')
        }
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
      } catch {
        // ignore URL update issues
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
