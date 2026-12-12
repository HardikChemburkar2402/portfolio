import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App.jsx'

describe('Full Dual-Persona Portfolio App Integration', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/portfolio/')
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-mode')
  })

  it('renders the complete EN portfolio and transforms visually/structurally into JP Shokumu mode on toggle', () => {
    render(<App />)

    expect(document.documentElement.dataset.mode).toBe('en')
    expect(screen.getAllByTestId('project-card')).toHaveLength(16)
    expect(screen.getByText(/Oracle Cloud Infrastructure 2025 Certified Data Science Professional/i)).toBeInTheDocument()
    expect(screen.getByText(/Multi-Label Conversational Sentiment Neural Network Competition/i)).toBeInTheDocument()

    // Toggle to Japanese mode via Header
    const jpToggle = screen.getByRole('button', { name: /日本語（日本企業向け表示モード）/i })
    fireEvent.click(jpToggle)

    expect(document.documentElement.dataset.mode).toBe('jp')
    expect(document.documentElement.lang).toBe('ja')
    expect(window.location.search).toContain('lang=jp')
    expect(screen.getByText(/採用担当者様へ — 基本情報・職務要約/)).toBeInTheDocument()
    expect(screen.getAllByText(/背景 \(S\)/).length).toBeGreaterThan(0)
  })
})
