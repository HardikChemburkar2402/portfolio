import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { render, screen, fireEvent, act } from '@testing-library/react'
import App from '../App.jsx'
import { Hero } from '../components/Hero.jsx'
import { ProjectsSection } from '../components/ProjectsSection.jsx'
import { ContactSection } from '../components/ContactSection.jsx'
import { CONTACT_CONFIG } from '../data/profileData.js'

describe('V2.1 Manga Aesthetic, Cinematic Hero Intro, LINE QR & Security Suite', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    window.history.replaceState({}, '', '/portfolio/')
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('uses clean straightforward "Projects" heading (no "16" in title) and "Read in detail" card buttons', () => {
    const { rerender } = render(<ProjectsSection lang="en" />)
    const heading = screen.getByRole('heading', { level: 2, name: /^Projects$/i })
    expect(heading).toBeInTheDocument()
    expect(heading.textContent).toBe('Projects')

    const detailButtons = screen.getAllByRole('button', { name: /^Read in detail$/i })
    expect(detailButtons).toHaveLength(16)
    expect(screen.queryByText(/Full STAR Case Study/i)).not.toBeInTheDocument()

    rerender(<ProjectsSection lang="jp" />)
    expect(screen.getByRole('heading', { level: 2, name: 'プロジェクト' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: '詳細を見る' })).toHaveLength(16)
  })

  it('removes portrait anime shadow and choreographs scroll/touch-driven hero intro (backdrop -> center poster waiting for scroll/touch -> docked right)', () => {
    render(<Hero lang="en" />)

    // Old anime shadow toggle & image must be completely gone
    expect(screen.queryByRole('button', { name: /Anime Shadow/i })).not.toBeInTheDocument()
    expect(document.querySelector('.portrait-anime-shadow')).toBeNull()

    // Stage 1: backdrop reveal
    const stageEl = screen.getByTestId('hero-cinema-stage')
    expect(stageEl).toHaveAttribute('data-intro-stage', 'backdrop')

    // Stage 2: Hardik rises centered in front of giant poster name overlay and WAITS for scroll/touch
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'center')
    expect(screen.getByTestId('hero-poster-name')).toHaveTextContent(/HARDIK/i)

    // Even after 8 seconds with no scroll/touch, it remains on the centered poster waiting for the viewer
    act(() => {
      vi.advanceTimersByTime(8000)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'center')

    // Desktop scroll (wheel down) triggers smooth glide -> docked
    fireEvent.wheel(window, { deltaY: 90 })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'gliding')
    act(() => {
      vi.advanceTimersByTime(1450)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'docked')

    // Replay Intro restarts, and Smartphone touch triggers smooth glide -> docked
    const replayBtn = screen.getByRole('button', { name: /Replay Intro/i })
    fireEvent.click(replayBtn)
    expect(stageEl).toHaveAttribute('data-intro-stage', 'backdrop')
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'center')

    fireEvent.touchStart(stageEl, { touches: [{ clientX: 160, clientY: 260 }] })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'gliding')
    act(() => {
      vi.advanceTimersByTime(1450)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'docked')
  })

  it('renders static full-page anime background, manga emphasis stamps on metrics, and active chip for non-popular card tags', () => {
    render(<App />)
    act(() => {
      vi.advanceTimersByTime(2500)
    })

    expect(document.querySelector('.anime-world-bg')).not.toBeNull()
    expect(document.querySelectorAll('.manga-impact-tile').length).toBeGreaterThanOrEqual(4)
    expect(document.querySelectorAll('.manga-sfx-tag').length).toBeGreaterThanOrEqual(4)

    // Click a non-popular tag on a card (e.g. ChromaDB) and verify active tag pill appears in toolbar
    const chromaTagBtns = screen.getAllByRole('button', { name: 'ChromaDB' })
    fireEvent.click(chromaTagBtns[0])
    expect(screen.getByRole('button', { name: /#ChromaDB ×/i })).toBeInTheDocument()
  })

  it('integrates LINE QR image and https://line.me/ti/p/XCU7x58v4t link in ContactSection', () => {
    expect(CONTACT_CONFIG.lineContactUrl).toBe('https://line.me/ti/p/XCU7x58v4t')
    expect(fs.existsSync(path.resolve(process.cwd(), 'public', 'assets', 'line-qr.png'))).toBe(true)

    render(<ContactSection lang="en" />)
    const lineTab = screen.getByRole('tab', { name: /LINE/i })
    fireEvent.click(lineTab)

    const qrImg = screen.getByAltText(/LINE QR/i)
    expect(qrImg).toHaveAttribute('src', expect.stringContaining('line-qr.png'))

    const lineLink = screen.getByRole('link', { name: /Connect on LINE/i })
    expect(lineLink).toHaveAttribute('href', 'https://line.me/ti/p/XCU7x58v4t')
  })

  it('passes security checks: noopener noreferrer on all _blank links, safe URL schemes, zero unsafe DOM sinks or leaked env files', () => {
    render(<App />)
    act(() => {
      vi.advanceTimersByTime(2500)
    })

    // Check every anchor across main view + switching all contact tabs
    for (const tabName of [/Work Gmail/i, /15-Min Intro Call/i, /LINE/i, /LinkedIn/i]) {
      const tab = screen.getByRole('tab', { name: tabName })
      fireEvent.click(tab)
      const anchors = Array.from(document.querySelectorAll('a[href]'))
      for (const a of anchors) {
        const href = a.getAttribute('href') || ''
        expect(href).toMatch(/^(https:\/\/|mailto:|#|(?:\/|\.\/)(?:portfolio\/)?(?:assets|resumes)\/)/)
        if (a.getAttribute('target') === '_blank') {
          const rel = a.getAttribute('rel') || ''
          expect(rel).toContain('noopener')
          expect(rel).toContain('noreferrer')
        }
      }
    }

    // Static source code scan for dangerous XSS/code-execution sinks
    const srcRoot = path.resolve(process.cwd(), 'src')
    const walk = (dir) =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
        const full = path.join(dir, d.name)
        if (d.isDirectory()) return d.name === 'test' ? [] : walk(full)
        return full.endsWith('.js') || full.endsWith('.jsx') ? [full] : []
      })

    for (const file of walk(srcRoot)) {
      const code = fs.readFileSync(file, 'utf-8')
      expect(code, `Unsafe sink in ${file}`).not.toMatch(/dangerouslySetInnerHTML|\beval\s*\(|new\s+Function\s*\(/)
    }

    // Ensure no .env files exist inside public/
    const pubFiles = fs.readdirSync(path.resolve(process.cwd(), 'public'))
    expect(pubFiles.some((f) => f.startsWith('.env'))).toBe(false)
  })
})
