import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from '../components/Header.jsx'

describe('Header, EN/JP mode switch & Multi-Resume Download Menu', () => {
  it('renders brand identity, navigation, and switches from EN to JP when 日本語 is clicked', () => {
    const onToggleLang = vi.fn()
    render(<Header lang="en" onToggleLang={onToggleLang} />)

    expect(screen.getByText('Hardik Chemburkar')).toBeInTheDocument()
    const enBtn = screen.getByRole('button', { name: /English/i })
    const jpBtn = screen.getByRole('button', { name: /日本語/i })
    expect(enBtn).toHaveAttribute('aria-pressed', 'true')
    expect(jpBtn).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(jpBtn)
    expect(onToggleLang).toHaveBeenCalledWith('jp')
  })

  it('displays Katakana subtitle in JP mode and lists all 3 resume options with safe updating fallbacks', () => {
    render(<Header lang="jp" onToggleLang={() => {}} />)

    expect(screen.getByText(/ハーディク・チェンブルカル/)).toBeInTheDocument()

    const trigger = screen.getByRole('button', { name: /レジュメ|職務経歴書|Resume/i })
    fireEvent.click(trigger)

    const items = screen.getAllByRole('menuitem')
    expect(items).toHaveLength(3)

    // First item is ready downloadable PDF
    expect(items[0]).toHaveAttribute('href', expect.stringContaining('Hardik_Chemburkar_Master_Resume_EN.pdf'))

    // Both Shokumu Keirekisho items use non-404 mailto request fallback while status === 'updating'
    expect(items[1]).toHaveAttribute('href', expect.stringContaining('mailto:hardikchemburkar@gmail.com'))
    expect(items[2]).toHaveAttribute('href', expect.stringContaining('mailto:hardikchemburkar@gmail.com'))

    // Escape closes the dropdown
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryAllByRole('menuitem')).toHaveLength(0)
  })
})
