import { TECHNICAL_PILLARS, SOFT_SKILLS } from '../data/profileData.js'

export function SkillsSection({ lang = 'en' }) {
  const isJp = lang === 'jp'

  return (
    <section id="skills" className="page-section">
      <div className="shell-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {isJp
                ? '技術スキル＆現場で信頼されるソフトスキル'
                : 'Technical Architecture & Evidence-Backed Soft Skills'}
            </h2>
            <p className="section-desc">
              {isJp
                ? 'モデル精度だけでなく、チーム協調・非技術部門への説明力・オフライン現場での堅牢な実装力を具体的実績とともに示します。'
                : 'What hiring managers need to know in 10 seconds: every core tool I ship with, paired with concrete proof of how I lead teams and communicate business impact.'}
            </p>
          </div>
        </div>

        <div className="skills-layout">
          <div>
            <h3 className="subpanel-heading">
              {isJp ? '技術スタック（プロジェクト適用件数付き）' : 'Technical Capabilities (with Project Count)'}
            </h3>
            <div className="tech-pillars-stack">
              {TECHNICAL_PILLARS.map((pillar) => {
                const copy = isJp ? pillar.jp : pillar.en
                return (
                  <article key={pillar.id} className="pillar-card">
                    <h4 className="pillar-title">{copy.title}</h4>
                    <p className="pillar-focus">{copy.focus}</p>
                    <div className="skill-chip-list">
                      {pillar.skills.map((sk) => (
                        <span key={sk.name} className="skill-chip">
                          <span>{sk.name}</span>
                          <span
                            className="skill-chip-count"
                            title={isJp ? `${sk.projects}件のプロジェクトで使用` : `Used in ${sk.projects} projects`}
                          >
                            {sk.projects}
                          </span>
                        </span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="subpanel-heading">
              {isJp
                ? 'ソフトスキル・業務推進力（具体的な裏付け実績）'
                : 'Soft Skills & Team Ownership (Verified Proof)'}
            </h3>
            <div className="soft-skills-stack">
              {SOFT_SKILLS.map((item) => {
                const copy = isJp ? item.jp : item.en
                return (
                  <article key={item.id} className="soft-card">
                    <div className="soft-card-top">
                      <h4 className="soft-title">{copy.title}</h4>
                      <span className="soft-metric">{item.metric}</span>
                    </div>
                    <p className="soft-desc">{copy.description}</p>
                    <p className="soft-proof">{copy.proof}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
