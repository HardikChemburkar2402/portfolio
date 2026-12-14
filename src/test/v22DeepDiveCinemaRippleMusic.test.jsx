import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { render, screen, fireEvent, act } from '@testing-library/react'
import App from '../App.jsx'
import { PROJECTS } from '../data/projectsData.js'
import { ProjectsSection } from '../components/ProjectsSection.jsx'
import { Hero } from '../components/Hero.jsx'
import { AmbientMusicPlayer } from '../components/AmbientMusicPlayer.jsx'

describe('V2.2 Deep-Dive Case Studies, Cinematic Ease-Out Intro, Pond Ripples & 40% Anime BGM', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    window.history.replaceState({}, '', '/portfolio/')
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('provides distinct, rich deep-dive engineering case studies (not copy-pasted card STAR) for all 16 projects in EN and JP', () => {
    expect(PROJECTS).toHaveLength(16)
    for (const p of PROJECTS) {
      for (const lang of ['en', 'jp']) {
        const block = p[lang]
        expect(block.deepDive, `Missing ${lang}.deepDive on ${p.id}`).toBeDefined()
        expect(block.deepDive.overview.length).toBeGreaterThan(80)
        expect(block.deepDive.architecture.length).toBeGreaterThan(100)
        expect(block.deepDive.challenges.length).toBeGreaterThanOrEqual(3)
        expect(block.deepDive.impactMetrics.length).toBeGreaterThanOrEqual(3)
        expect(block.deepDive.keyTakeaways.length).toBeGreaterThanOrEqual(2)

        // Ensure deepDive is NOT just copy-pasted card STAR strings
        expect(block.deepDive.overview).not.toBe(block.star.situation)
        expect(block.deepDive.architecture).not.toBe(block.star.action)
      }
    }

    render(<ProjectsSection lang="en" />)
    fireEvent.click(screen.getAllByRole('button', { name: /^Read in detail$/i })[0])
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveTextContent(/System Architecture & Technical Pipeline/i)
    expect(dialog).toHaveTextContent(/Engineering Challenges & Key Decisions/i)
    expect(dialog).toHaveTextContent(/Key Takeaways & Production Value/i)
  })

  it('choreographs a scroll-and-touch driven ease-out hero intro (backdrop -> center waits -> wheel/touch -> gliding -> docked) using GPU transforms', () => {
    render(<Hero lang="en" />)
    const stageEl = screen.getByTestId('hero-cinema-stage')
    expect(stageEl).toHaveAttribute('data-intro-stage', 'backdrop')

    // Beat 2 at 550ms: Hardik pops up centered over giant poster name and waits for scroll or touch
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'center')
    expect(screen.getByTestId('hero-scroll-touch-cue')).toBeInTheDocument()

    // Does not auto-advance without user scroll/touch
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'center')

    // Beat 3 on scroll: smooth ease-out lateral glide to right side
    fireEvent.wheel(window, { deltaY: 80 })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'gliding')

    // Beat 4 after glide completes: docked with staggered left-side executive details
    act(() => {
      vi.advanceTimersByTime(1400)
    })
    expect(stageEl).toHaveAttribute('data-intro-stage', 'docked')

    // Verify CSS uses exponential ease-out curve and does NOT snap grid-column: 1 / -1
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src', 'styles', 'app.css'), 'utf-8')
    expect(css).toContain('cubic-bezier(0.16, 1, 0.3, 1)')
    expect(css).not.toMatch(/\.hero-cinema-stage\.is-center\s+\.portrait-stage[\s\S]*?grid-column:\s*1\s*\/\s*-1/)
  })

  it('creates tactile concentric pond-water ripple waves inside buttons when pressed', () => {
    render(<App />)
    act(() => {
      vi.advanceTimersByTime(5000)
    })

    const btn = screen.getAllByRole('button', { name: /^Read in detail$/i })[0]
    fireEvent.pointerDown(btn, { clientX: 40, clientY: 20 })
    const ripple = btn.querySelector('.pond-ripple')
    expect(ripple).not.toBeNull()
  })

  it('plays local renamed HTML5 audio track (tokyo-ambient-theme.mp3) ON by default at 20% (0.2) subtle volume with cold-tab click unlock', async () => {
    const audioFile = path.resolve(process.cwd(), 'public', 'assets', 'audio', 'tokyo-ambient-theme.mp3')
    expect(fs.existsSync(audioFile)).toBe(true)
    expect(fs.statSync(audioFile).size).toBeGreaterThan(1_000_000)

    const playSpy = vi
      .spyOn(window.HTMLMediaElement.prototype, 'play')
      .mockRejectedValueOnce(new DOMException('Autoplay blocked until gesture', 'NotAllowedError'))
      .mockResolvedValue(undefined)
    const pauseSpy = vi.spyOn(window.HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})

    render(<AmbientMusicPlayer lang="en" />)
    const playerRoot = screen.getByTestId('ambient-music-player')
    const audioEl = screen.getByTestId('ambient-audio-element')

    expect(playerRoot).toHaveAttribute('data-volume', '20')
    expect(playerRoot).toHaveAttribute('data-default-on', 'true')
    expect(audioEl.getAttribute('src')).toContain('assets/audio/tokyo-ambient-theme.mp3')
    expect(audioEl.volume).toBeCloseTo(0.2, 5)
    expect(playSpy).toHaveBeenCalledTimes(1)

    // Flush initial NotAllowedError rejection, then verify any document click/touch unlocks playback at 0.2 volume
    await act(async () => {
      await Promise.resolve()
    })
    await act(async () => {
      fireEvent.pointerDown(document.body)
      await Promise.resolve()
    })
    expect(playSpy).toHaveBeenCalledTimes(2)
    expect(audioEl.volume).toBeCloseTo(0.2, 5)

    // Toggling button pauses cleanly
    fireEvent.click(screen.getByRole('button', { name: /Pause background music/i }))
    expect(pauseSpy).toHaveBeenCalled()
  })

  it('enforces smartphone scalability: viewport-fit=cover, scrollable mobile nav pills, 16px iOS zoom-safe inputs, and sticky drawer header', () => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8')
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src', 'styles', 'app.css'), 'utf-8')
    expect(html).toContain('viewport-fit=cover')
    expect(css).not.toMatch(/\.header-nav\s*\{\s*display:\s*none;\s*\}/)
    expect(css).toMatch(/\.search-input,\s*\.template-preview-box\s*\{[\s\S]*?font-size:\s*16px;/)
    expect(css).toMatch(/env\(safe-area-inset-bottom/)
  })

  it('prevents mobile 390px horizontal overflow and keeps Replay Intro clear of hero status badges', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src', 'styles', 'app.css'), 'utf-8')
    expect(css).toMatch(/html\s*\{[\s\S]*?overflow-x:\s*clip;/)
    expect(css).toMatch(/@media\s*\(max-width:\s*1024px\)[\s\S]*?\.hero-cinema-controls\s*\{[\s\S]*?position:\s*relative;/)
    expect(css).not.toMatch(/@media\s*\(max-width:\s*540px\)[\s\S]*?\.header-inner\s*\{[^}]*padding:\s*8px\s+0;/)
  })

  it('positions hero poster name in the upper sky zone above torso and anchors cutout flush to the 580px cinema frame', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src', 'styles', 'app.css'), 'utf-8')
    expect(css).toMatch(/\.hero-stage-backdrop\s*\{[\s\S]*?height:\s*580px;/)
    expect(css).toMatch(/\.hero-stage-center-title\s*\{[\s\S]*?top:\s*20px;/)
    expect(css).not.toMatch(/\.hero-stage-center-title\s*\{[\s\S]*?top:\s*46%;/)
    expect(css).toMatch(/\.hero-cinema-stage\.is-center\s+\.portrait-stage\s*\{[\s\S]*?translate3d\(-83\.4%,\s*0,\s*0\)/)
    expect(css).toMatch(/\.portrait-dock-watermark\s*\{[\s\S]*?top:\s*50px;/)
  })
})
