import { useState, useEffect, useRef } from 'react'
import { PROFILE, RESUMES } from '../data/profileData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'

const NAV_ITEMS = [
  { id: 'overview', en: 'Overview', jp: '職務要約' },
  { id: 'skills', en: 'Skills', jp: '技術・強み' },
  { id: 'projects', en: 'Projects (16)', jp: '開発実績 (16)' },
  { id: 'competitions', en: 'Competitions', jp: 'コンペ実績' },
  { id: 'credentials', en: 'Experience & OCI', jp: '経歴・資格・論文' },
  { id: 'contact', en: 'Contact', jp: 'お問い合わせ' },
]

export function Header({ lang = 'en', onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const wrapRef = useRef(null)
  const isJp = lang === 'jp'

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [menuOpen])

  const getResumeHref = (item) => {
    if (item.status === 'ready' && item.file) {
      return assetUrl(item.file)
    }
    const subject = encodeURIComponent(item.mailtoSubject || 'Resume Request — Hardik Chemburkar')
    const body = encodeURIComponent(
      isJp
        ? 'ハーディク様\n\nポートフォリオを拝見しました。最新の職務経歴書（PDF）をご送付いただけますでしょうか。\n\n会社名：\n担当者名：'
        : 'Hi Hardik,\n\nI visited your portfolio and would like to request a copy of your finalized Shokumu Keirekisho PDF.\n\nCompany:\nName:',
    )
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <header className="site-header">
      <div className="shell-container header-inner">
        <a href="#overview" className="brand-block">
          <span className="brand-name">{PROFILE.name}</span>
          <span className="brand-sub">
            {isJp ? `${PROFILE.katakana} · AI / データサイエンス` : 'AI / ML Engineer · Data Scientist'}
          </span>
        </a>

        <nav className="header-nav" aria-label={isJp ? '主要ナビゲーション' : 'Primary Navigation'}>
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {isJp ? item.jp : item.en}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <div className="lang-switch" role="group" aria-label="Language and layout mode">
            <button
              type="button"
              className="lang-btn"
              aria-pressed={!isJp}
              aria-label="English editorial mode"
              onClick={() => onToggleLang && onToggleLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={isJp}
              aria-label="日本語（日本企業向け表示モード）"
              onClick={() => onToggleLang && onToggleLang('jp')}
            >
              日本語
            </button>
          </div>

          <div className="resume-menu-wrap" ref={wrapRef}>
            <button
              type="button"
              className="btn-primary"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name="download" size={15} />
              <span>{isJp ? '職務経歴書 / CV' : 'Download Resume'}</span>
            </button>

            {menuOpen && (
              <div className="resume-dropdown" role="menu" aria-label={isJp ? '履歴書・職務経歴書メニュー' : 'Resume download options'}>
                {RESUMES.map((item) => {
                  const copy = isJp ? item.jp : item.en
                  const isReady = item.status === 'ready' && item.file
                  return (
                    <a
                      key={item.id}
                      role="menuitem"
                      className="resume-item"
                      href={getResumeHref(item)}
                      download={isReady ? item.downloadName : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <div>
                        <span className="resume-item-title">{copy.label}</span>
                        <span className="resume-item-note">{copy.note}</span>
                      </div>
                      <span className={`badge-pill ${isReady ? 'badge-ready' : 'badge-updating'}`}>
                        {isReady ? 'PDF' : isJp ? '送付依頼' : 'Request'}
                      </span>
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
