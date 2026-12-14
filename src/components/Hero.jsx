import { useState, useEffect, useCallback, useRef } from 'react'
import { PROFILE, HERO_METRICS, JAPAN_READINESS, RESUMES } from '../data/profileData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function MangaFocusLines() {
  return (
    <svg className="manga-focus-svg" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="0" x2="42" y2="24" />
      <line x1="0" y1="18" x2="30" y2="28" />
      <line x1="200" y1="0" x2="156" y2="24" />
      <line x1="200" y1="22" x2="168" y2="32" />
      <line x1="0" y1="120" x2="38" y2="96" />
      <line x1="200" y1="120" x2="158" y2="95" />
    </svg>
  )
}

export function Hero({ lang = 'en' }) {
  // Scroll- & Touch-driven choreography:
  // 1. 'backdrop' (0ms) -> 'center' (480ms): opens centered poster with Hardik over HARDIK CHEMBURKAR and WAITS
  // 2. First desktop scroll (wheel / scroll / ArrowDown / Space) OR smartphone touch (touchstart / touchmove / tap cue)
  //    triggers 'gliding' (1.38s ease-out lateral glide) -> 'docked' (staggered left executive details reveal)
  const [stage, setStage] = useState(() => (prefersReducedMotion() ? 'docked' : 'backdrop'))
  const [runId, setRunId] = useState(0)
  const dockTimerRef = useRef(null)
  const isJp = lang === 'jp'
  const copy = isJp ? PROFILE.jp : PROFILE.en
  const primaryResume = isJp ? RESUMES[1] : RESUMES[0]

  const clearDockTimer = useCallback(() => {
    if (dockTimerRef.current) {
      clearTimeout(dockTimerRef.current)
      dockTimerRef.current = null
    }
  }, [])

  const triggerGlideToDocked = useCallback(() => {
    setStage((prev) => {
      if (prev === 'gliding' || prev === 'docked') return prev
      clearDockTimer()
      dockTimerRef.current = setTimeout(() => {
        setStage('docked')
        dockTimerRef.current = null
      }, 1250)
      return 'gliding'
    })
  }, [clearDockTimer])

  // Initial entrance: backdrop -> centered poster, then hold for user's first scroll or touch
  useEffect(() => {
    if (prefersReducedMotion()) {
      setStage('docked')
      return undefined
    }
    const tCenter = setTimeout(() => {
      setStage((prev) => (prev === 'backdrop' ? 'center' : prev))
    }, 480)
    return () => {
      clearTimeout(tCenter)
    }
  }, [runId])

  // Cleanup dock timer on unmount
  useEffect(() => () => clearDockTimer(), [clearDockTimer])

  // Attach scroll (desktop) & touch (smartphone) triggers while waiting in 'backdrop' or 'center'
  useEffect(() => {
    if (stage !== 'backdrop' && stage !== 'center') return undefined

    const isIgnoredControl = (target) => {
      if (!target || typeof target.closest !== 'function') return false
      return Boolean(target.closest('.cinema-ctrl-btn, .site-header, .bgm-floating-bar'))
    }

    const onWheel = (e) => {
      if (Math.abs(e.deltaY || 0) < 2 && Math.abs(e.deltaX || 0) < 2) return
      if (typeof window !== 'undefined' && window.scrollY < 24 && (e.deltaY || 0) > 0 && e.cancelable) {
        e.preventDefault()
      }
      triggerGlideToDocked()
    }

    const onScroll = () => {
      if (typeof window !== 'undefined' && window.scrollY > 12) {
        triggerGlideToDocked()
      }
    }

    const onTouch = (e) => {
      if (isIgnoredControl(e.target)) return
      triggerGlideToDocked()
    }

    const onKeyDown = (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : ''
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' || tag === 'a') return
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        triggerGlideToDocked()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [stage, triggerGlideToDocked])

  const handleReplay = useCallback(() => {
    clearDockTimer()
    if (typeof window !== 'undefined' && window.scrollY > 24 && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setStage('backdrop')
    setRunId((n) => n + 1)
  }, [clearDockTimer])

  const handleSkip = useCallback(() => {
    clearDockTimer()
    setStage('docked')
  }, [clearDockTimer])

  return (
    <section id="overview" className="hero-section">
      <div className="shell-container">
        <div
          className={`hero-cinema-stage is-${stage}`}
          data-testid="hero-cinema-stage"
          data-intro-stage={stage}
        >
          {/* Beat 1 & 2: Full-Stage Tokyo AI Anime Skyline Cinema Canvas */}
          <div
            className="hero-stage-backdrop"
            style={{ backgroundImage: `url(${assetUrl(PROFILE.japanBg)})` }}
            aria-hidden="true"
          />

          {/* Beat 2: Giant Centered Poster Name BEHIND Hardik's Centered Cutout */}
          <div className="hero-stage-center-title" data-testid="hero-poster-name" aria-hidden="true">
            <span className="poster-jp-kicker">{PROFILE.katakana}</span>
            <span className="poster-first">HARDIK</span>
            <span className="poster-last">CHEMBURKAR</span>
          </div>

          {/* Interactive Scroll (Desktop) / Touch (Smartphone) Cue while centered poster awaits input */}
          {(stage === 'backdrop' || stage === 'center') && (
            <button
              type="button"
              className="hero-scroll-cue"
              data-testid="hero-scroll-touch-cue"
              onClick={triggerGlideToDocked}
            >
              <span className="cue-desktop-label">
                {isJp ? '↓ スクロールして詳細を見る' : '↓ Scroll to explore'}
              </span>
              <span className="cue-touch-label">
                {isJp ? '↑ タップ・スワイプして詳細を見る' : 'Tap or swipe to explore'}
              </span>
            </button>
          )}

          {/* Skip / Replay Controls */}
          <div className="hero-cinema-controls">
            {stage !== 'docked' ? (
              <button type="button" className="cinema-ctrl-btn" onClick={handleSkip}>
                {isJp ? 'イントロをスキップ →' : 'Skip Intro →'}
              </button>
            ) : (
              <button type="button" className="cinema-ctrl-btn" onClick={handleReplay}>
                {isJp ? '▶ イントロ再生' : '▶ Replay Intro'}
              </button>
            )}
          </div>

          {/* Beat 4: Left Executive Recruiter Panel — staggered ease-out reveal after Hardik glides to the right */}
          <div className="seinen-frame hero-main-panel">
            <div className="hero-stagger hero-stagger-1">
              <div className="availability-row">
                <span className="badge-pill badge-ready">
                  <span className="live-dot" aria-hidden="true" />
                  {isJp ? '日本でのAI・データ職 積極応募中（CoE発給後 即日入社可）' : 'Open to Roles in Japan · Immediate Start Upon CoE'}
                </span>
                <span className="badge-pill badge-seal">
                  {isJp ? 'OCI 2025 認定データサイエンティスト' : 'OCI 2025 Certified Data Scientist'}
                </span>
              </div>

              <h1 className="hero-headline">
                {PROFILE.name}
                {isJp && <span className="hero-katakana-sub">{PROFILE.katakana}</span>}
              </h1>

              <p className="hero-role-bar">{copy.roleHeadline}</p>
            </div>

            <div className="hero-stagger hero-stagger-2">
              <p className="hero-thesis">{copy.heroThesis}</p>
              {!isJp && <p className="hero-subthesis">{copy.subThesis}</p>}

              {isJp && (
                <div>
                  <h2 className="shokumu-table-title">{JAPAN_READINESS.jp.tableTitle}</h2>
                  <table className="shokumu-table">
                    <tbody>
                      {JAPAN_READINESS.jp.rows.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          <td>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div
              className="hero-metrics-grid hero-stagger hero-stagger-3"
              aria-label={isJp ? '主要定量実績' : 'Key Quantified Achievements'}
            >
              {HERO_METRICS.map((m) => {
                const mc = isJp ? m.jp : m.en
                const sfxLabel = isJp ? m.sfx.jp : m.sfx.en
                return (
                  <div key={m.value} className="metric-tile manga-impact-tile screentone-bg">
                    <MangaFocusLines />
                    <span className="manga-sfx-tag" aria-hidden="true">
                      {sfxLabel}
                    </span>
                    <span className="metric-big tabular-num">
                      <span className="manga-num-slash">{m.value}</span>
                    </span>
                    <span className="metric-unit">{mc.unit}</span>
                    <span className="metric-detail">{mc.detail}</span>
                  </div>
                )
              })}
            </div>

            <div className="hero-stagger hero-stagger-4">
              {!isJp && (
                <div className="readiness-strip" style={{ marginBottom: '18px' }} aria-label="Japan Relocation and Hiring Readiness">
                  <div className="readiness-item">
                    <strong>Relocation:</strong> {JAPAN_READINESS.en.relocation}
                  </div>
                  <div className="readiness-item">
                    <strong>Earliest Start:</strong> {JAPAN_READINESS.en.startWindow}
                  </div>
                  <div className="readiness-item">
                    <strong>Visa Status:</strong> {JAPAN_READINESS.en.visa}
                  </div>
                  <div className="readiness-item">
                    <strong>Languages:</strong> {JAPAN_READINESS.en.languages}
                  </div>
                </div>
              )}

              <div className="hero-cta-row">
                <a href="#projects" className="btn-primary">
                  <span>{isJp ? 'プロジェクトを見る' : 'View Projects'}</span>
                </a>
                <a
                  href={assetUrl(primaryResume.file)}
                  download={primaryResume.downloadName}
                  className="btn-secondary"
                >
                  <Icon name="download" size={15} />
                  <span>{isJp ? '職務経歴書 (PDF)' : 'Download Resume (PDF)'}</span>
                </a>
                <a href="#contact" className="btn-outline">
                  <Icon name="mail" size={15} />
                  <span>{isJp ? '連絡・面談予約 (LINE / Mail)' : 'Reach Out (LINE · Meet · Gmail)'}</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  aria-label="GitHub Profile"
                >
                  <Icon name="github" size={15} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Hardik's Real Cutout Stage */}
          <aside
            className="seinen-frame portrait-stage"
            aria-label={isJp ? 'プロフィール写真' : 'Profile Portrait'}
            onClick={() => {
              if (stage === 'backdrop' || stage === 'center') {
                triggerGlideToDocked()
              }
            }}
          >
            <div
              className="portrait-window-bg"
              style={{ backgroundImage: `url(${assetUrl(PROFILE.japanBg)})` }}
              aria-hidden="true"
            />

            <div className="portrait-topbar">
              <span className="badge-pill badge-updating tabular-num">M.S. DS · 3.88 GPA</span>
              <span className="badge-pill badge-seal">{isJp ? '東京赴任可' : 'JAPAN READY'}</span>
            </div>

            <div className="portrait-dock-watermark" aria-hidden="true">
              <span>HARDIK</span>
              <span>CHEMBURKAR</span>
            </div>

            <div className="portrait-layers">
              <img
                src={assetUrl(PROFILE.photo)}
                alt={
                  isJp
                    ? 'ハーディク・チェンブルカル — AI / データサイエンティスト'
                    : 'Hardik Chemburkar — AI / ML Engineer and Data Scientist'
                }
                width="720"
                height="1067"
                className="portrait-real-photo"
              />
            </div>

            <div className="portrait-caption">
              <span>{isJp ? 'ムンバイ → 日本赴任準備可' : 'Mumbai, India → Japan Ready'}</span>
              <span className="tabular-num">Edge AI · RAG · BI</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
