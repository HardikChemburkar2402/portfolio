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

  it('displays Katakana subtitle in JP mode and lists all 3 finalized downloadable PDFs (EN Resume, Shokumu Keirekisho, Rirekisho)', () => {
    render(<Header lang="jp" onToggleLang={() => {}} />)

    expect(screen.getByText(/ハーディク・チェンブルカル/)).toBeInTheDocument()

    const trigger = screen.getByRole('button', { name: /レジュメ|職務経歴書|Resume/i })
    fireEvent.click(trigger)

    const items = screen.getAllByRole('menuitem')
    expect(items).toHaveLength(3)

    expect(items[0]).toHaveAttribute('href', expect.stringContaining('Hardik_Chemburkar_Resume.pdf'))
    expect(items[0]).toHaveAttribute('download', 'Hardik_Chemburkar_Resume.pdf')

    expect(items[1]).toHaveAttribute(
      'href',
      expect.stringContaining('Hardik_Chemburkar_Resume_Shokumu_Keirekisho.pdf'),
    )
    expect(items[1]).toHaveAttribute('download', 'Hardik_Chemburkar_Shokumu_Keirekisho.pdf')

    expect(items[2]).toHaveAttribute('href', expect.stringContaining('Hardik_Chemburkar_Resume_Rirekisho.pdf'))
    expect(items[2]).toHaveAttribute('download', 'Hardik_Chemburkar_Rirekisho.pdf')

    // Escape closes the dropdown
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryAllByRole('menuitem')).toHaveLength(0)
  })
})
