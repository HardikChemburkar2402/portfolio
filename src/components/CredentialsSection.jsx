import {
  EXPERIENCE,
  GRADUATE_RESEARCH,
  EDUCATION,
  OCI_SPOTLIGHT,
  CERTIFICATIONS,
  PUBLICATIONS,
} from '../data/profileData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'

export function CredentialsSection({ lang = 'en' }) {
  const isJp = lang === 'jp'
  const ociCopy = isJp ? OCI_SPOTLIGHT.jp : OCI_SPOTLIGHT.en

  return (
    <section id="credentials" className="page-section">
      <div className="shell-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {isJp ? '経歴・資格・論文' : 'Experience & Credentials'}
            </h2>
            <p className="section-desc">
              {isJp
                ? '日本の職務経歴書基準に沿って「企業インターン・組織運営経験」と「大学院研究実績」を明確に区分し、公式資格と査読論文を掲載しています。'
                : 'Industry internships, graduate research at the University of Arizona, verified Oracle Cloud Data Science badge, and peer-reviewed papers.'}
            </p>
          </div>
          <span className="manga-vol-stamp tabular-num" aria-hidden="true">
            VOL.04 // RECORD
          </span>
        </div>

        <div className="credentials-grid">
          <div>
            <h3 className="subpanel-heading">
              {isJp ? '実務インターンシップ・リーダーシップ経験' : 'Industry Internships & Leadership Experience'}
            </h3>
            {EXPERIENCE.map((exp) => {
              const copy = isJp ? exp.jp : exp.en
              return (
                <article key={exp.id} className="timeline-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                        {copy.role}
                      </h4>
                      <p style={{ margin: '2px 0 0', fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>
                        {copy.org} <span style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>· {copy.location}</span>
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="tabular-num" style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--ink-strong)', display: 'block' }}>
                        {exp.period}
                      </span>
                      <span className="badge-pill badge-ready" style={{ marginTop: '4px' }}>
                        {exp.metric}
                      </span>
                    </div>
                  </div>
                  <ul style={{ margin: '10px 0 0', paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '13.8px' }}>
                    {copy.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              )
            })}

            <h3 className="subpanel-heading" style={{ marginTop: '28px' }}>
              {isJp ? '大学院データサイエンス研究・プロジェクト実績' : 'Graduate Data Science Research & Project Work'}
            </h3>
            {GRADUATE_RESEARCH.map((gr) => {
              const copy = isJp ? gr.jp : gr.en
              return (
                <article key={gr.id} className="timeline-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                        {copy.role}
                      </h4>
                      <p style={{ margin: '2px 0 0', fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>
                        {copy.org} <span style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>· {copy.location}</span>
                      </p>
                    </div>
                    <span className="tabular-num" style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--ink-strong)' }}>
                      {gr.period}
                    </span>
                  </div>
                  <p style={{ margin: '8px 0', fontSize: '12.5px', fontWeight: 600, color: 'var(--ink-muted)' }}>
                    {copy.note}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '13.8px' }}>
                    {copy.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              )
            })}

            <h3 className="subpanel-heading" style={{ marginTop: '28px' }}>
              {isJp ? '学歴（Education）' : 'Education'}
            </h3>
            {EDUCATION.map((edu) => {
              const copy = isJp ? edu.jp : edu.en
              return (
                <article key={edu.period} className="timeline-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                        {copy.degree}
                      </h4>
                      <p style={{ margin: '2px 0 0', fontSize: '14px', fontWeight: 600, color: 'var(--ink-body)' }}>
                        {copy.school}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="tabular-num" style={{ fontSize: '12.5px', fontWeight: 700, display: 'block' }}>
                        {edu.period}
                      </span>
                      <span className="badge-pill badge-updating tabular-num" style={{ marginTop: '4px' }}>
                        GPA {edu.gpa}
                      </span>
                    </div>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--ink-muted)' }}>{copy.details}</p>
                </article>
              )
            })}
          </div>

          <div>
            <h3 className="subpanel-heading">
              <Icon name="shield" size={18} />
              <span>{isJp ? '公式認定クラウドAI資格（Oracle）' : 'Verified Cloud Data Science Badge'}</span>
            </h3>

            <article className="oci-spotlight screentone-bg">
              <img
                src={assetUrl(OCI_SPOTLIGHT.badgeImage)}
                alt="Oracle Cloud Infrastructure 2025 Certified Data Science Professional Official Badge"
                width="502"
                height="282"
                className="oci-badge-img"
              />
              <div>
                <span className="badge-pill badge-seal tabular-num">{OCI_SPOTLIGHT.issued}</span>
                <h4 style={{ margin: '8px 0 4px', fontSize: '17px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                  {ociCopy.title}
                </h4>
                <p style={{ margin: '0 0 8px', fontSize: '12.5px', fontWeight: 700, color: 'var(--accent)' }}>
                  {ociCopy.issuer}
                </p>
                <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: 'var(--ink-body)' }}>
                  {ociCopy.description}
                </p>
                <a
                  href={OCI_SPOTLIGHT.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Icon name="external" size={15} />
                  <span>{ociCopy.cta}</span>
                </a>
              </div>
            </article>

            <h3 className="subpanel-heading" style={{ marginTop: '24px' }}>
              <Icon name="book" size={18} />
              <span>{isJp ? '査読付き論文（3本・うち筆頭著者2本）' : 'Peer-Reviewed Publications (3 · 2× First Author)'}</span>
            </h3>
            {PUBLICATIONS.map((pub) => {
              const copy = isJp ? pub.jp : pub.en
              return (
                <article key={pub.en.title} className="pub-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                    <span className={`badge-pill ${pub.firstAuthor ? 'badge-seal' : 'badge-updating'}`}>
                      {copy.badge}
                    </span>
                    <span className="tabular-num" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-muted)' }}>
                      {pub.year}
                    </span>
                  </div>
                  <h4 style={{ margin: '4px 0', fontSize: '14.5px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                    {copy.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: '12.8px', color: 'var(--ink-muted)' }}>{copy.citation}</p>
                </article>
              )
            })}

            <h3 className="subpanel-heading" style={{ marginTop: '24px' }}>
              <Icon name="award" size={18} />
              <span>{isJp ? 'その他の専門認定・語学修了証' : 'Additional Certifications & Japanese Study'}</span>
            </h3>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.en} className="cert-item" style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '13.8px', color: 'var(--ink-strong)' }}>
                    {isJp ? cert.jp : cert.en}
                  </strong>
                  <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {cert.issuer} · {cert.when}
                  </span>
                </div>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ minHeight: '32px', padding: '4px 10px', fontSize: '12px' }}
                  >
                    <Icon name="external" size={13} />
                    <span>{isJp ? '証明' : 'Verify'}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
