import { useState } from 'react'
import { PROFILE, HERO_METRICS, JAPAN_READINESS, RESUMES } from '../data/profileData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'

export function Hero({ lang = 'en' }) {
  const [shadowVisible, setShadowVisible] = useState(true)
  const isJp = lang === 'jp'
  const copy = isJp ? PROFILE.jp : PROFILE.en
  const primaryResume = RESUMES[0]

  return (
    <section id="overview" className="hero-section">
      <div className="shell-container hero-grid">
        <div className="seinen-frame hero-main-panel">
          <div>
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
              {isJp && (
                <span
                  style={{
                    display: 'block',
                    fontSize: 'clamp(16px, 2vw, 21px)',
                    fontWeight: 700,
                    color: 'var(--ink-muted)',
                    marginTop: '4px',
                  }}
                >
                  {PROFILE.katakana}
                </span>
              )}
            </h1>

            <p className="hero-role-bar">{copy.roleHeadline}</p>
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

          <div className="hero-metrics-grid" aria-label={isJp ? '主要定量実績' : 'Key Quantified Achievements'}>
            {HERO_METRICS.map((m) => {
              const mc = isJp ? m.jp : m.en
              return (
                <div key={m.value} className="metric-tile screentone-bg">
                  <span className="metric-big tabular-num">{m.value}</span>
                  <span className="metric-unit">{mc.unit}</span>
                  <span className="metric-detail">{mc.detail}</span>
                </div>
              )
            })}
          </div>

          {!isJp && (
            <div className="readiness-strip" aria-label="Japan Relocation and Hiring Readiness">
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
              <span>{isJp ? '全16件のSTAR開発実績を見る' : 'Explore All 16 STAR Projects'}</span>
            </a>
            <a
              href={assetUrl(primaryResume.file)}
              download={primaryResume.downloadName}
              className="btn-secondary"
            >
              <Icon name="download" size={15} />
              <span>{isJp ? '英文レジュメ (PDF)' : 'Download Master Resume (PDF)'}</span>
            </a>
            <a href="#contact" className="btn-outline">
              <Icon name="mail" size={15} />
              <span>{isJp ? '面談・連絡する (JST対応)' : 'Reach Out (JST-Ready)'}</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              aria-label="GitHub Profile"
            >
              <Icon name="github" size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <aside className="seinen-frame portrait-stage" aria-label={isJp ? 'プロフィール写真' : 'Profile Portrait'}>
          <div className="portrait-topbar">
            <span className="badge-pill badge-updating tabular-num">M.S. DS · 3.88 GPA</span>
            <button
              type="button"
              className="shadow-toggle-btn"
              aria-pressed={shadowVisible}
              aria-label={isJp ? 'Anime Shadow 背景レイヤー切替' : 'Toggle Anime Shadow Background Layer'}
              onClick={() => setShadowVisible((v) => !v)}
            >
              {isJp
                ? `アニメ影: ${shadowVisible ? 'ON' : 'OFF'}`
                : `Anime Shadow: ${shadowVisible ? 'On' : 'Off'}`}
            </button>
          </div>

          <div className="portrait-layers">
            <img
              src={assetUrl(PROFILE.animeShadow)}
              alt=""
              width="720"
              height="960"
              aria-hidden="true"
              className={`portrait-anime-shadow ${shadowVisible ? '' : 'is-hidden'}`}
            />
            <img
              src={assetUrl(PROFILE.photo)}
              alt="Hardik Chemburkar — AI / ML Engineer and Data Scientist"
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
    </section>
  )
}
