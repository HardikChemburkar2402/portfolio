import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ProjectsSection } from '../components/ProjectsSection.jsx'

describe('16-Project Filterable STAR Showcase & Deep-Dive Drawer', () => {
  it('renders all 16 STAR project cards with bold metrics, filters by category/tag, and resets on empty search', () => {
    render(<ProjectsSection lang="en" />)

    const cards = screen.getAllByTestId('project-card')
    expect(cards).toHaveLength(16)
    expect(screen.getByText('490,482')).toBeInTheDocument()
    expect(screen.getByText('+$46,150')).toBeInTheDocument()

    // Filter by category: Edge AI & Computer Vision
    const edgeTab = screen.getByRole('button', { name: /Edge AI & Computer Vision/i })
    fireEvent.click(edgeTab)
    const edgeCards = screen.getAllByTestId('project-card')
    expect(edgeCards.length).toBeGreaterThanOrEqual(3)
    expect(edgeCards.length).toBeLessThan(16)

    // Filter by unmatched search query -> empty state + reset button (Review Focus #2)
    const searchInput = screen.getByRole('searchbox')
    fireEvent.change(searchInput, { target: { value: 'zzznomatch999' } })
    expect(screen.queryAllByTestId('project-card')).toHaveLength(0)

    const resetBtn = screen.getByRole('button', { name: /Reset all filters/i })
    fireEvent.click(resetBtn)
    expect(screen.getAllByTestId('project-card')).toHaveLength(16)
  })

  it('keeps PodiumPulse free of 404 GitHub links and opens/closes the accessible STAR dialog drawer', () => {
    render(<ProjectsSection lang="en" />)

    const allLinks = Array.from(document.querySelectorAll('a')).map((a) => a.getAttribute('href') || '')
    expect(allLinks.some((href) => href.includes('HardikChemburkar2402/PodiumPulse'))).toBe(false)
    expect(screen.getByText(/AI-Augmented Full-Stack Architecture/i)).toBeInTheDocument()

    // Open STAR deep-dive drawer on first project
    const detailBtns = screen.getAllByRole('button', { name: /Full STAR Case Study/i })
    fireEvent.click(detailBtns[0])

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveTextContent(/DHLitSearch/i)

    // Press Escape to close
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders Japanese STAR labels (背景・課題・取り組み・成果) in JP mode', () => {
    render(<ProjectsSection lang="jp" />)
    expect(screen.getAllByText(/背景 \(S\)/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/成果 \(R\)/).length).toBeGreaterThan(0)
  })
})
