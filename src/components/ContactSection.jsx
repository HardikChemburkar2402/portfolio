import { useState, useEffect } from 'react'
import { PROFILE, CONTACT_CONFIG, RESUMES } from '../data/profileData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'

export function ContactSection({ lang = 'en' }) {
  const isJp = lang === 'jp'
  const [activeTab, setActiveTab] = useState('email')
  const [tplLang, setTplLang] = useState(isJp ? 'jp' : 'en')
  const [selectedWindow, setSelectedWindow] = useState(CONTACT_CONFIG.jstWindows[1].id)
  const [copyState, setCopyState] = useState(null) // null | 'copied' | 'fallback'

  useEffect(() => {
    setTplLang(lang === 'jp' ? 'jp' : 'en')
  }, [lang])

  const activeTemplate = CONTACT_CONFIG.templates[tplLang] || CONTACT_CONFIG.templates.en
  const encodedSubj = encodeURIComponent(activeTemplate.subject)
  const encodedBody = encodeURIComponent(activeTemplate.body)
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_CONFIG.email)}&su=${encodedSubj}&body=${encodedBody}`
  const mailtoUrl = `mailto:${CONTACT_CONFIG.email}?subject=${encodedSubj}&body=${encodedBody}`

  const chosenWindowObj =
    CONTACT_CONFIG.jstWindows.find((w) => w.id === selectedWindow) || CONTACT_CONFIG.jstWindows[0]
  const windowLabel = isJp ? chosenWindowObj.labelJp : chosenWindowObj.labelEn

  const meetSubject = encodeURIComponent(
    isJp
      ? `【15分Google Meet面談のご相談】Hardik Chemburkar様（希望枠：${windowLabel}）`
      : `15-Min Google Meet Intro Call (${windowLabel}) — Hardik Chemburkar`,
  )
  const meetBody = encodeURIComponent(
    isJp
      ? `ハーディク・チェンブルカル様\n\n以下の時間帯にて15分ほどのオンライン面談（Google Meet）をお願いしたくご連絡いたしました。\n\n・希望時間帯：${windowLabel}\n・候補日：\n・会社名／ご担当者名：\n\nよろしくお願いいたします。`
      : `Hi Hardik,\n\nLet's schedule a 15-minute Google Meet intro call regarding a role in Japan.\n\nPreferred JST Window: ${windowLabel}\nProposed Date(s):\nCompany & Role:\n\nBest regards,`,
  )
  const meetHref = CONTACT_CONFIG.calendarBookingUrl
    ? CONTACT_CONFIG.calendarBookingUrl
    : `mailto:${CONTACT_CONFIG.email}?subject=${meetSubject}&body=${meetBody}`

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(CONTACT_CONFIG.email)
        setCopyState('copied')
        return
      }
      throw new Error('Clipboard API unavailable')
    } catch {
      setCopyState('fallback')
    }
  }

  return (
    <section id="contact" className="page-section">
      <div className="shell-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {isJp ? 'お問い合わせ・カジュアル面談' : 'Contact'}
            </h2>
            <p className="section-desc">
              {isJp
                ? 'メール（日本語テンプレ対応）、15分Google Meet（日本時間JST対応）、LINE公式QR、またはLinkedInよりお気軽にご連絡ください。'
                : 'Reach out via Gmail (with 1-click EN / JP templates), schedule a 15-minute Google Meet in JST, connect directly on LINE, or message me on LinkedIn.'}
            </p>
          </div>
          <span className="manga-vol-stamp tabular-num" aria-hidden="true">
            VOL.05 // CONNECT
          </span>
        </div>

        <div className="seinen-frame contact-hub">
          <div className="contact-tabs" role="tablist" aria-label={isJp ? '連絡手段の切り替え' : 'Outreach method tabs'}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'email'}
              className="contact-tab-btn"
              onClick={() => setActiveTab('email')}
            >
              <Icon name="mail" size={16} />
              <span>{isJp ? '1. Gmail / ビジネスメール' : '1. Work Gmail & Template'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'meet'}
              className="contact-tab-btn"
              onClick={() => setActiveTab('meet')}
            >
              <Icon name="calendar" size={16} />
              <span>{isJp ? '2. 15分 Google Meet (JST)' : '2. 15-Min Intro Call (JST)'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'line'}
              className="contact-tab-btn is-line-tab"
              onClick={() => setActiveTab('line')}
            >
              <span>{isJp ? '3. LINE（QR・直接連絡）' : '3. LINE (QR & Chat)'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'direct'}
              className="contact-tab-btn"
              onClick={() => setActiveTab('direct')}
            >
              <Icon name="linkedin" size={16} />
              <span>{isJp ? '4. LinkedIn / GitHub' : '4. LinkedIn & Profiles'}</span>
            </button>
          </div>

          {activeTab === 'email' && (
            <div role="tabpanel">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <strong style={{ fontSize: '15px', color: 'var(--ink-strong)' }}>
                    {isJp ? '連絡先メールアドレス: ' : 'Work Email: '}
                  </strong>
                  <span className="tabular-num" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    {CONTACT_CONFIG.email}
                  </span>
                </div>

                <div className="lang-switch" role="group" aria-label="Recruiter email template language">
                  <button
                    type="button"
                    className="lang-btn"
                    aria-pressed={tplLang === 'en'}
                    onClick={() => setTplLang('en')}
                  >
                    EN Template
                  </button>
                  <button
                    type="button"
                    className="lang-btn"
                    aria-pressed={tplLang === 'jp'}
                    onClick={() => setTplLang('jp')}
                  >
                    日本語 ビジネスメール
                  </button>
                </div>
              </div>

              <textarea
                readOnly
                className="template-preview-box"
                value={`${isJp ? '件名' : 'Subject'}: ${activeTemplate.subject}\n\n${activeTemplate.body}`}
                aria-label={isJp ? 'メール文面プレビュー' : 'Pre-filled email template preview'}
              />

              <div className="project-actions" style={{ marginTop: '14px' }}>
                <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Icon name="mail" size={15} />
                  <span>{isJp ? 'Gmailで作成画面を開く' : 'Open in Gmail'}</span>
                </a>
                <a href={mailtoUrl} className="btn-secondary">
                  <Icon name="external" size={15} />
                  <span>{isJp ? '標準メールソフトで開く' : 'Open Default Mail App'}</span>
                </a>
                <button type="button" className="btn-outline" onClick={handleCopyEmail}>
                  <Icon name="copy" size={15} />
                  <span>{isJp ? 'メールアドレスをコピー' : 'Copy Email'}</span>
                </button>
              </div>

              {copyState && (
                <p role="status" style={{ margin: '10px 0 0', fontSize: '13px', fontWeight: 700, color: copyState === 'copied' ? 'var(--positive)' : 'var(--accent)' }}>
                  {copyState === 'copied' && <Icon name="check" size={14} />}{' '}
                  {copyState === 'copied'
                    ? isJp
                      ? `コピーしました: ${CONTACT_CONFIG.email}`
                      : `Copied to clipboard: ${CONTACT_CONFIG.email}`
                    : isJp
                      ? `連絡先アドレス: ${CONTACT_CONFIG.email}`
                      : `Direct work email: ${CONTACT_CONFIG.email}`}
                </p>
              )}
            </div>
          )}

          {activeTab === 'meet' && (
            <div role="tabpanel">
              <p style={{ margin: '0 0 8px', fontSize: '14.5px', color: 'var(--ink-body)' }}>
                {isJp
                  ? 'インド標準時（IST）と日本標準時（JST）は時差がわずか3時間半のため、日本の営業時間（12:30〜21:00 JST）に合わせて柔軟にGoogle Meet面談が可能です。ご希望の時間帯をお選びください：'
                  : 'India (IST) and Japan (JST) overlap across the entire Japanese workday (only a 3.5-hour offset). Select your preferred JST window for a quick 15-minute Google Meet:'}
              </p>

              <div className="jst-window-grid">
                {CONTACT_CONFIG.jstWindows.map((win) => (
                  <button
                    key={win.id}
                    type="button"
                    className="jst-slot-btn"
                    aria-pressed={selectedWindow === win.id}
                    onClick={() => setSelectedWindow(win.id)}
                  >
                    {isJp ? win.labelJp : win.labelEn}
                  </button>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={meetHref}
                  target={CONTACT_CONFIG.calendarBookingUrl ? '_blank' : undefined}
                  rel={CONTACT_CONFIG.calendarBookingUrl ? 'noopener noreferrer' : undefined}
                  className="btn-primary"
                >
                  <Icon name="calendar" size={15} />
                  <span>
                    {CONTACT_CONFIG.calendarBookingUrl
                      ? isJp
                        ? 'Googleカレンダーで予約する'
                        : 'Book Instant Google Meet Slot'
                      : isJp
                        ? '選択したJST時間帯でGoogle Meet面談を申し込む'
                        : 'Request 15-Min Google Meet in Selected JST Window'}
                  </span>
                </a>
              </div>
            </div>
          )}

          {activeTab === 'line' && (
            <div role="tabpanel" className="line-connect-panel">
              <div className="line-qr-card">
                <img
                  src={assetUrl(CONTACT_CONFIG.lineQrImage)}
                  alt={isJp ? 'Hardik Chemburkar LINE QRコード' : 'Hardik Chemburkar LINE QR Code'}
                  width="200"
                  height="200"
                  className="line-qr-img"
                />
              </div>
              <div className="line-connect-info">
                <span className="badge-pill badge-line">LINE Official Quick Connect</span>
                <h3 style={{ margin: '10px 0 6px', fontSize: '20px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                  {isJp
                    ? 'LINEでのスピーディーなご連絡・日程調整に対応'
                    : 'Instant Messaging & Scheduling on LINE'}
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: '14.5px', color: 'var(--ink-body)', maxWidth: '56ch' }}>
                  {isJp
                    ? 'スマートフォンで左のQRコードを読み取るか、下のボタンから直接友だち追加・メッセージ送信が可能です。日本の採用ご担当者様・エージェント様との迅速な連絡に対応しております。'
                    : 'Scan the QR code with the LINE app or click below to connect directly—ideal for fast interview coordination with teams and recruiters across Japan.'}
                </p>
                <div className="project-actions">
                  <a
                    href={CONTACT_CONFIG.lineContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-line"
                  >
                    <Icon name="external" size={15} />
                    <span>{isJp ? 'LINEで友だち追加・連絡する' : 'Connect on LINE'}</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'direct' && (
            <div role="tabpanel">
              <p style={{ margin: '0 0 14px', fontSize: '14.5px', color: 'var(--ink-body)' }}>
                {isJp
                  ? 'LinkedInおよびLINEのダイレクトメッセージは24時間以内に返信いたします。GitHubおよびHugging Faceの公開コード・モデルも以下よりご確認いただけます。'
                  : 'LinkedIn Direct Message and LINE are my fastest async channels for recruiters in Tokyo—I respond within 24 hours.'}
              </p>
              <div className="project-actions">
                <a
                  href={CONTACT_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Icon name="linkedin" size={15} />
                  <span>{isJp ? 'LinkedInでメッセージを送る' : 'Message on LinkedIn'}</span>
                </a>
                <a
                  href={CONTACT_CONFIG.lineContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-line"
                >
                  <Icon name="external" size={15} />
                  <span>{isJp ? 'LINEで連絡する' : 'Chat on LINE'}</span>
                </a>
                <a
                  href={CONTACT_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Icon name="github" size={15} />
                  <span>GitHub (@HardikChemburkar2402)</span>
                </a>
                <a
                  href={PROFILE.huggingfaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Icon name="huggingface" size={15} />
                  <span>Hugging Face (@hxrdik24)</span>
                </a>
                <a
                  href={CONTACT_CONFIG.kaggleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Icon name="external" size={15} />
                  <span>Kaggle</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <footer className="site-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '14px', alignItems: 'center' }}>
            <div>
              <strong style={{ color: 'var(--ink-strong)' }}>
                {PROFILE.name} ({PROFILE.katakana})
              </strong>{' '}
              · {isJp ? 'アリゾナ大学大学院 データサイエンス修士' : 'M.S. Data Science, University of Arizona'} ·{' '}
              <a
                href={assetUrl((isJp ? RESUMES[1] : RESUMES[0]).file)}
                download={(isJp ? RESUMES[1] : RESUMES[0]).downloadName}
                style={{ textDecoration: 'underline' }}
              >
                {isJp ? '職務経歴書PDF' : 'Download Resume PDF'}
              </a>{' '}
              ·{' '}
              <a
                href={isJp ? 'https://hardikchemburkar.com/' : 'https://hardikchemburkar.com/jp/'}
                hrefLang={isJp ? 'en' : 'ja'}
                style={{ textDecoration: 'underline' }}
              >
                {isJp ? 'English Version' : '日本語版 (Japanese)'}
              </a>
            </div>
            <div style={{ fontStyle: 'italic' }}>
              {isJp
                ? '「倒れることは恥ではない。真の恥は起き上がらないことだ」— 継続学習と誠実な実装を信条としています。'
                : '“There is no shame in falling down; true resolve is standing back up stronger.”'}
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
