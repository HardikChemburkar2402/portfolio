import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import {
  PROFILE,
  HERO_METRICS,
  JAPAN_READINESS,
  TECHNICAL_PILLARS,
  SOFT_SKILLS,
  COMPETITIONS,
  EXPERIENCE,
  GRADUATE_RESEARCH,
  EDUCATION,
  OCI_SPOTLIGHT,
  CERTIFICATIONS,
  PUBLICATIONS,
  RESUMES,
  CONTACT_CONFIG,
} from '../data/profileData.js'
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  POPULAR_TAGS,
  filterProjects,
} from '../data/projectsData.js'
import { useLocale } from '../hooks/useLocale.js'

describe('Bilingual profile & 16-project STAR data contracts', () => {
  it('contains exactly 16 projects (6 flagships + 10 archive) with full EN/JP STAR & metrics', () => {
    expect(PROJECTS).toHaveLength(16)
    expect(PROJECTS.filter((p) => p.featured)).toHaveLength(6)
    expect(PROJECTS.filter((p) => !p.featured)).toHaveLength(10)

    const validCategories = new Set(PROJECT_CATEGORIES.map((c) => c.id))
    for (const p of PROJECTS) {
      expect(validCategories.has(p.category)).toBe(true)
      expect(p.tags.length).toBeGreaterThanOrEqual(2)
      expect(p.metric.value.length).toBeGreaterThan(0)
      expect(p.thumbnail).toMatch(/assets\/projects\/.+\.png$/)
      for (const lang of ['en', 'jp']) {
        expect(p[lang].title.length).toBeGreaterThan(2)
        expect(p[lang].subtitle.length).toBeGreaterThan(2)
        expect(p[lang].star.situation.length).toBeGreaterThan(15)
        expect(p[lang].star.task.length).toBeGreaterThan(15)
        expect(p[lang].star.action.length).toBeGreaterThan(15)
        expect(p[lang].star.result.length).toBeGreaterThan(15)
      }
    }
  })

  it('excludes personal and empty drill repositories', () => {
    const serialized = JSON.stringify(PROJECTS)
    for (const excluded of [
      'upcomingny2027',
      'upcomingvalsecret',
      'Assignment_MyCaptain',
      'My_Captain_Python',
      'python-data-analysis-quest',
    ]) {
      expect(serialized).not.toContain(excluded)
    }
  })

  it('frames PodiumPulse as active AI-augmented engineering with no 404 GitHub link', () => {
    const podium = PROJECTS.find((p) => p.id === 'podiumpulse')
    expect(podium).toBeDefined()
    expect(podium.links.github).toBeNull()
    expect(podium.links.privateNote.en).toMatch(/AI/i)
    expect(podium.links.privateNote.jp.length).toBeGreaterThan(5)
  })

  it('separates Industry/Leadership Experience from University of Arizona Graduate Research', () => {
    const expOrgs = EXPERIENCE.map((e) => e.en.org)
    expect(expOrgs).toContain('HydroTek Farm LLC')
    expect(expOrgs).toContain('The Sparks Foundation')
    expect(expOrgs).toContain('Rotaract Club of TCET')
    expect(expOrgs.join(' ')).not.toMatch(/University of Arizona/i)
    expect(GRADUATE_RESEARCH[0].en.org).toMatch(/University of Arizona/i)
  })

  it('defines 2 Master competitions, official OCI 2025 verify URL, 3 publications, and 3 resume slots', () => {
    expect(COMPETITIONS).toHaveLength(2)
    expect(COMPETITIONS[0].metric.value).toBe('0.85')
    expect(OCI_SPOTLIGHT.verifyUrl).toBe(
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=3ACFAD8DA530CA3B950CB7F917681CB75280414D36DE8019185605DF1C1F9CBD',
    )
    expect(PUBLICATIONS).toHaveLength(3)
    expect(RESUMES).toHaveLength(3)
    expect(HERO_METRICS).toHaveLength(4)
    expect(TECHNICAL_PILLARS).toHaveLength(4)
    expect(SOFT_SKILLS).toHaveLength(4)
    expect(JAPAN_READINESS.en.startWindow).toMatch(/CoE|Immediate/i)
    expect(PROFILE.email).toBe('hardikchemburkar@gmail.com')
    expect(CONTACT_CONFIG.email).toBe('hardikchemburkar@gmail.com')
    expect(CERTIFICATIONS.length).toBeGreaterThanOrEqual(6)
    expect(EDUCATION).toHaveLength(2)
    expect(POPULAR_TAGS.length).toBeGreaterThanOrEqual(6)
  })

  it('filters projects accurately across category, tech tag, and bilingual keyword query', () => {
    expect(filterProjects(PROJECTS, { category: 'all', tag: null, query: '', lang: 'en' })).toHaveLength(16)
    const edgeOnly = filterProjects(PROJECTS, { category: 'edge-cv', tag: null, query: '', lang: 'en' })
    expect(edgeOnly.length).toBeGreaterThanOrEqual(3)
    expect(edgeOnly.every((p) => p.category === 'edge-cv')).toBe(true)

    const biobert = filterProjects(PROJECTS, { category: 'all', tag: null, query: 'BioBERT', lang: 'en' })
    expect(biobert.map((p) => p.id)).toContain('dhlit')

    const jpSearch = filterProjects(PROJECTS, { category: 'all', tag: null, query: '水耕栽培', lang: 'jp' })
    expect(jpSearch.map((p) => p.id)).toContain('hydrotek')

    const empty = filterProjects(PROJECTS, { category: 'edge-cv', tag: 'R', query: 'nonexistent', lang: 'en' })
    expect(empty).toHaveLength(0)
  })
})

describe('useLocale hook & Review Focus #1 resilience', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/portfolio/')
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-mode')
  })

  it('defaults to en and toggles cleanly to jp updating html attributes and URL', () => {
    const { result } = renderHook(() => useLocale())
    expect(result.current.lang).toBe('en')
    expect(document.documentElement.dataset.mode).toBe('en')
    expect(document.documentElement.lang).toBe('en')

    act(() => result.current.toggleLang())
    expect(result.current.lang).toBe('jp')
    expect(document.documentElement.dataset.mode).toBe('jp')
    expect(document.documentElement.lang).toBe('ja')
    expect(window.location.search).toContain('lang=jp')
  })

  it('accepts ?lang=jp and uppercase ?lang=JA, falling back to en on unknown ?lang=fr', () => {
    window.history.replaceState({}, '', '/portfolio/?lang=JA')
    const { result: r1 } = renderHook(() => useLocale())
    expect(r1.current.lang).toBe('jp')

    window.localStorage.clear()
    window.history.replaceState({}, '', '/portfolio/?lang=fr')
    const { result: r2 } = renderHook(() => useLocale())
    expect(r2.current.lang).toBe('en')

    window.localStorage.clear()
    window.history.replaceState({}, '', '/jp/')
    const { result: r3 } = renderHook(() => useLocale())
    expect(r3.current.lang).toBe('jp')
  })

  it('does not crash when localStorage throws SecurityError', () => {
    const getSpy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })
    const setSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError')
    })

    const { result } = renderHook(() => useLocale())
    expect(result.current.lang).toBe('en')
    act(() => result.current.setLang('jp'))
    expect(result.current.lang).toBe('jp')

    getSpy.mockRestore()
    setSpy.mockRestore()
  })
})
