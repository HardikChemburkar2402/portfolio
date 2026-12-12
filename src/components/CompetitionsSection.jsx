import { COMPETITIONS } from '../data/profileData.js'
import { Icon } from './Icons.jsx'

export function CompetitionsSection({ lang = 'en' }) {
  const isJp = lang === 'jp'

  return (
    <section id="competitions" className="page-section">
      <div className="shell-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {isJp
                ? '大学院コンペティション・ベンチマーク実績（2大会）'
                : 'Hackathons & Graduate ML / NLP Competitions'}
            </h2>
            <p className="section-desc">
              {isJp
                ? 'アリゾナ大学大学院修士課程にて参加した2つの機械学習・自然言語処理コンペティション。未学習テストデータに対する厳格な汎化性能を競いました。'
                : 'Two competitive empirical benchmarks completed during my M.S. in Data Science at the University of Arizona—tested against blind evaluation splits.'}
            </p>
          </div>
        </div>

        <div className="comp-grid">
          {COMPETITIONS.map((comp) => {
            const copy = isJp ? comp.jp : comp.en
            return (
              <article key={comp.id} className="seinen-frame comp-card">
                <div className="comp-top">
                  <div>
                    <span className="badge-pill badge-updating">{copy.badge}</span>
                    <h3 style={{ margin: '10px 0 4px', fontSize: '20px', fontWeight: 800, color: 'var(--ink-strong)' }}>
                      {copy.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 600, color: 'var(--ink-muted)' }}>
                      {copy.org} · {comp.period}
                    </p>
                  </div>

                  <div className="comp-score-box">
                    <span className="tabular-num" style={{ fontSize: '26px', fontWeight: 800, display: 'block', lineHeight: 1.05 }}>
                      {comp.metric.value}
                    </span>
                    <span style={{ fontSize: '11px', color: '#dbeafe', display: 'block', marginTop: '3px' }}>
                      {isJp ? comp.metric.label.jp : comp.metric.label.en}
                    </span>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-body)' }}>{copy.summary}</p>

                <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '13.8px', color: 'var(--ink-strong)' }}>
                  {copy.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  {comp.links.github && (
                    <a href={comp.links.github} target="_blank" rel="noreferrer" className="btn-secondary">
                      <Icon name="github" size={15} />
                      <span>{isJp ? '競技コードを見る' : 'Competition Code'}</span>
                    </a>
                  )}
                  {comp.links.huggingface && (
                    <a href={comp.links.huggingface} target="_blank" rel="noreferrer" className="btn-primary">
                      <Icon name="huggingface" size={15} />
                      <span>{isJp ? '公開Hugging Faceモデル' : 'Public Hugging Face Model'}</span>
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
