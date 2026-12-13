import { describe, it, expect, beforeEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { render, screen, fireEvent } from '@testing-library/react'
import { renderHook } from '@testing-library/react'
import { ContactSection } from '../components/ContactSection.jsx'
import { ProjectsSection } from '../components/ProjectsSection.jsx'
import { Hero } from '../components/Hero.jsx'
import { CredentialsSection } from '../components/CredentialsSection.jsx'
import { useLocale } from '../hooks/useLocale.js'

describe('Final Review & Visual Audit Fixes (RED -> GREEN)', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/portfolio/')
    window.localStorage.clear()
  })

  it('syncs ContactSection recruiter email template automatically when lang toggles from en to jp', () => {
    const { rerender } = render(<ContactSection lang="en" />)
    let gmailLink = screen.getByRole('link', { name: /Open in Gmail/i })
    expect(decodeURIComponent(gmailLink.getAttribute('href'))).toContain('Hi Hardik')

    rerender(<ContactSection lang="jp" />)
    gmailLink = screen.getByRole('link', { name: /Gmail/i })
    expect(decodeURIComponent(gmailLink.getAttribute('href'))).toContain('ハーディク・チェンブルカル様')
  })

  it('auto-focuses inside ProjectDrawer, traps Tab focus within dialog, and restores opener focus on close', () => {
    render(<ProjectsSection lang="en" />)
    const opener = screen.getAllByRole('button', { name: /Read in detail/i })[0]
    opener.focus()
    expect(document.activeElement).toBe(opener)

    fireEvent.click(opener)
    const dialog = screen.getByRole('dialog')
    expect(dialog.contains(document.activeElement)).toBe(true)

    // Tab wrap from last focusable element back to first focusable inside dialog
    const focusables = dialog.querySelectorAll('a[href], button:not([disabled])')
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    last.focus()
    fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: false })
    expect(document.activeElement).toBe(first)

    // Escape restores focus to opener
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(document.activeElement).toBe(opener)
  })

  it('honors explicit unknown ?lang=fr fallback to en even when localStorage has stale jp', () => {
    window.localStorage.setItem('hc_portfolio_lang', 'jp')
    window.history.replaceState({}, '', '/portfolio/?lang=fr')
    const { result } = renderHook(() => useLocale())
    expect(result.current.lang).toBe('en')
  })

  it('sets explicit width/height attributes for CLS protection and optimizes PNG assets below 750KB each', () => {
    render(
      <>
        <Hero lang="en" />
        <CredentialsSection lang="en" />
      </>,
    )
    const realImg = screen.getByAltText(/Hardik Chemburkar/i)
    expect(realImg).toHaveAttribute('width')
    expect(realImg).toHaveAttribute('height')

    const ociImg = screen.getByAltText(/Oracle Cloud Infrastructure 2025/i)
    expect(ociImg).toHaveAttribute('width')
    expect(ociImg).toHaveAttribute('height')

    const assetsDir = path.resolve(process.cwd(), 'public', 'assets')
    const checkFiles = [
      path.join(assetsDir, 'hardik-photo.png'),
      path.join(assetsDir, 'japan-studio-bg.jpg'),
      path.join(assetsDir, 'line-qr.png'),
      ...fs.readdirSync(path.join(assetsDir, 'projects')).map((f) => path.join(assetsDir, 'projects', f)),
    ]
    for (const file of checkFiles) {
      const sizeBytes = fs.statSync(file).size
      expect(sizeBytes, `${path.basename(file)} exceeds 750KB (${sizeBytes})`).toBeLessThan(750 * 1024)
    }
  })

  it('includes CSS guardrails preventing drawer thumbnail flex-collapse, metric overflow, and mobile table overflow', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src', 'styles', 'app.css'), 'utf-8')
    expect(css).toMatch(/\.drawer-panel\s+\.project-thumb-wrap[\s\S]*?flex-shrink:\s*0/)
    expect(css).toMatch(/\.hero-grid[\s\S]*?align-items:\s*start/)
    expect(css).toMatch(/\.shokumu-table[\s\S]*?table-layout:\s*fixed/)
    expect(css).toMatch(/\.comp-card[\s\S]*?min-width:\s*0[\s\S]*?overflow-wrap:\s*anywhere/)
    expect(css).toMatch(/@media\s*\(max-width:\s*540px\)/)
  })
})
