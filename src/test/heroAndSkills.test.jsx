import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Hero } from '../components/Hero.jsx'
import { SkillsSection } from '../components/SkillsSection.jsx'

describe('Dual-Persona 10-Second Hero & Portrait Shadow Layer', () => {
  it('renders EN 10-second editorial hero with 4 bold metrics, Japan readiness, and real photo + anime shadow layer', () => {
    render(<Hero lang="en" />)

    expect(screen.getByText(/AI \/ ML Engineer/i)).toBeInTheDocument()
    expect(screen.getByText('490,482')).toBeInTheDocument()
    expect(screen.getByText('~90%')).toBeInTheDocument()
    expect(screen.getByText('0.85')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText(/Upon CoE \(Visa\) Issuance/i)).toBeInTheDocument()

    // Real photo is always foreground; anime layer is behind it as shadow
    const realImg = screen.getByAltText(/Hardik Chemburkar/i)
    expect(realImg).toHaveAttribute('src', expect.stringContaining('hardik-photo.png'))

    const shadowToggle = screen.getByRole('button', { name: /Anime Shadow/i })
    expect(shadowToggle).toHaveAttribute('aria-pressed', 'true')
    const shadowImg = document.querySelector('.portrait-anime-shadow')
    expect(shadowImg).not.toBeNull()
    expect(shadowImg.getAttribute('src')).toContain('hardik-anime.png')
    expect(shadowImg.classList.contains('is-hidden')).toBe(false)

    // Toggling hides only the background shadow while real photo stays intact
    fireEvent.click(shadowToggle)
    expect(shadowToggle).toHaveAttribute('aria-pressed', 'false')
    expect(shadowImg.classList.contains('is-hidden')).toBe(true)
    expect(realImg).toHaveAttribute('src', expect.stringContaining('hardik-photo.png'))
  })

  it('switches structural layout in JP mode to Shokumu Keirekisho executive specification table', () => {
    render(<Hero lang="jp" />)

    expect(screen.getByText(/採用担当者様へ/)).toBeInTheDocument()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('最終学歴')).toBeInTheDocument()
    expect(screen.getByText('語学力')).toBeInTheDocument()
    expect(screen.getByText(/日常会話/)).toBeInTheDocument()
    expect(screen.getByText(/JLPT N4/)).toBeInTheDocument()
    expect(screen.getByText('ビザ・入社可能時期')).toBeInTheDocument()
  })
})

describe('Technical & Evidence-Backed Soft Skills Matrix', () => {
  it('renders all 4 technical pillars with text labels and all 4 evidence-backed soft skills in EN and JP', () => {
    const { rerender } = render(<SkillsSection lang="en" />)

    expect(screen.getByText('Machine Learning, Deep Learning & Edge AI')).toBeInTheDocument()
    expect(screen.getByText('Google Coral TPU')).toBeInTheDocument()
    expect(screen.getByText('Cross-Functional Team Coordination & Harmony')).toBeInTheDocument()
    expect(screen.getByText(/3- & 6-Person Teams/)).toBeInTheDocument()

    rerender(<SkillsSection lang="jp" />)
    expect(screen.getByText('機械学習・深層学習・エッジAI実装')).toBeInTheDocument()
    expect(screen.getByText('チーム協調性とプロジェクト推進力（和と責任感）')).toBeInTheDocument()
  })
})
