import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { CompetitionsSection } from '../components/CompetitionsSection.jsx'
import { CredentialsSection } from '../components/CredentialsSection.jsx'
import { ContactSection } from '../components/ContactSection.jsx'

describe('Graduate Competitions, OCI Credentials & Japan-Ready Contact Hub', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders both graduate competitions (Neural Network CodaBench & Statistical NLP) in EN and JP', () => {
    const { rerender } = render(<CompetitionsSection lang="en" />)
    expect(screen.getByText(/Multi-Label Conversational Sentiment Neural Network Competition/i)).toBeInTheDocument()
    expect(screen.getByText('0.85')).toBeInTheDocument()
    expect(screen.getByText(/Statistical NLP Text Classification & Ensemble Competition/i)).toBeInTheDocument()

    rerender(<CompetitionsSection lang="jp" />)
    expect(screen.getByText(/マルチラベル対話感情分類ニューラルネットワーク/)).toBeInTheDocument()
    expect(screen.getByText(/統計的NLPテキスト分類/)).toBeInTheDocument()
  })

  it('renders separated Industry Experience vs Graduate Research, official OCI 2025 badge, and 3 publications', () => {
    render(<CredentialsSection lang="en" />)

    expect(screen.getByText('HydroTek Farm LLC')).toBeInTheDocument()
    expect(screen.getByText('The Sparks Foundation')).toBeInTheDocument()
    expect(screen.getByText('Rotaract Club of TCET')).toBeInTheDocument()
    expect(screen.getByText(/Graduate Data Science Researcher & Capstone Lead/i)).toBeInTheDocument()

    const ociImg = screen.getByAltText(/Oracle Cloud Infrastructure 2025/i)
    expect(ociImg).toHaveAttribute('src', expect.stringContaining('OCI25DSOCP.png'))

    const verifyLink = screen.getByRole('link', { name: /Verify Official Oracle Credential/i })
    expect(verifyLink).toHaveAttribute(
      'href',
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=3ACFAD8DA530CA3B950CB7F917681CB75280414D36DE8019185605DF1C1F9CBD',
    )

    expect(screen.getByText('Hydroponics by Using Edge Devices')).toBeInTheDocument()
    expect(screen.getByText('Hydrotrophic Agriculture: Scope and Limitations')).toBeInTheDocument()
    expect(screen.getByText(/AI Based Pedagogies for Teaching Learning/i)).toBeInTheDocument()
  })

  it('supports EN/JP Gmail recruiter templates, graceful clipboard fallback (Review Focus #4), and JST call slots', async () => {
    render(<ContactSection lang="en" />)

    // Switch email template to Japanese Business Email
    const jpTplBtn = screen.getByRole('button', { name: /日本語 ビジネスメール/i })
    fireEvent.click(jpTplBtn)
    const gmailLink = screen.getByRole('link', { name: /Open in Gmail/i })
    expect(decodeURIComponent(gmailLink.getAttribute('href'))).toContain('ハーディク・チェンブルカル様')

    // Simulate missing/rejected navigator.clipboard -> must not crash, must show fallback status with email
    const origClipboard = navigator.clipboard
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Clipboard blocked')),
      },
    })

    const copyBtn = screen.getByRole('button', { name: /Copy Email/i })
    fireEvent.click(copyBtn)

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/hardikchemburkar@gmail.com/i)
    })

    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: origClipboard })

    // Switch to 15-Min Intro Call (JST) tab
    const jstTab = screen.getByRole('tab', { name: /15-Min Intro Call/i })
    fireEvent.click(jstTab)
    expect(screen.getByText(/12:30 – 15:00 JST/i)).toBeInTheDocument()
    expect(screen.getByText(/18:00 – 21:00 JST/i)).toBeInTheDocument()
  })
})
