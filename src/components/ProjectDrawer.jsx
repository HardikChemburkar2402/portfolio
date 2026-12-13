import { useEffect, useRef } from 'react'
import { PROFILE } from '../data/profileData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'

export function ProjectDrawer({ project, lang = 'en', onClose }) {
  const isJp = lang === 'jp'
  const panelRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return
    const previousFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (closeBtnRef.current) {
      closeBtnRef.current.focus()
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
    }
  }, [project, onClose])

  if (!project) return null

  const handlePanelKeyDown = (e) => {
    if (e.key !== 'Tab' || !panelRef.current) return
    const focusables = Array.from(
      panelRef.current.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'),
    )
    if (focusables.length === 0) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const copy = isJp ? project.jp : project.en
  const starRows = [
    { key: isJp ? '背景 (Situation)' : 'Situation', text: copy.star.situation, isResult: false },
    { key: isJp ? '課題・目標 (Task)' : 'Task', text: copy.star.task, isResult: false },
    { key: isJp ? '取り組み・工夫 (Action)' : 'Action & Architecture', text: copy.star.action, isResult: false },
    { key: isJp ? '定量的成果・価値 (Result)' : 'Result & Business Impact', text: copy.star.result, isResult: true },
  ]

  const walkthroughSubject = isJp
    ? `【設計・コード解説面談のご相談】${project.jp.title}`
    : `Code Walkthrough Request: ${project.en.title}`
  const walkthroughMailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(walkthroughSubject)}`

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        onKeyDown={handlePanelKeyDown}
      >
        <div className="drawer-header">
          <div>
            <span className="badge-pill badge-updating tabular-num">{project.period}</span>
            <h2 id="drawer-project-title" style={{ margin: '10px 0 4px', fontSize: '23px', color: 'var(--ink-strong)' }}>
              {copy.title}
            </h2>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-muted)', fontWeight: 600 }}>{copy.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn-secondary"
            onClick={onClose}
            aria-label={isJp ? '閉じる' : 'Close case study'}
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="project-thumb-wrap" style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--line-strong)' }}>
          <img
            src={assetUrl(project.thumbnail)}
            alt={copy.title}
            width="960"
            height="600"
            className="project-thumb"
          />
          <div className="project-metric-overlay">
            <span className="project-metric-val tabular-num">{project.metric.value}</span>
            <span className="project-metric-unit">{isJp ? project.metric.unit.jp : project.metric.unit.en}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '12px' }}>
          {starRows.map((row) => (
            <div key={row.key} className={`drawer-star-card ${row.isResult ? 'is-result' : ''}`}>
              <strong style={{ display: 'block', fontSize: '12.5px', color: 'var(--accent)', marginBottom: '4px' }}>
                {row.key}
              </strong>
              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-strong)' }}>{row.text}</p>
            </div>
          ))}
        </div>

        <div>
          <strong style={{ display: 'block', fontSize: '13px', marginBottom: '8px', color: 'var(--ink-strong)' }}>
            {isJp ? '使用技術・ツール' : 'Technologies & Methods'}
          </strong>
          <div className="project-tags">
            {project.tags.map((t) => (
              <span key={t} className="skill-chip">
                {t}
              </span>
            ))}
          </div>
        </div>

        {project.links.privateNote && (
          <div className="private-build-note">
            {isJp ? project.links.privateNote.jp : project.links.privateNote.en}
          </div>
        )}

        <div className="project-actions">
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Icon name="github" size={15} />
              <span>{isJp ? 'GitHubリポジトリ' : 'View on GitHub'}</span>
            </a>
          )}
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Icon name="external" size={15} />
              <span>{isJp ? '公開ダッシュボードを見る' : 'Open Live Dashboard'}</span>
            </a>
          )}
          {project.links.huggingface && (
            <a href={project.links.huggingface} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Icon name="huggingface" size={15} />
              <span>Hugging Face Model</span>
            </a>
          )}
          {project.links.privateNote && (
            <a href={walkthroughMailto} className="btn-outline">
              <Icon name="mail" size={15} />
              <span>{isJp ? '設計・コード解説面談を依頼' : 'Request Architecture Walkthrough'}</span>
            </a>
          )}
          <button type="button" className="btn-secondary" onClick={onClose}>
            <span>{isJp ? '一覧へ戻る' : 'Back to Projects'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
