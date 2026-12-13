import { useState, useMemo } from 'react'
import { PROFILE } from '../data/profileData.js'
import { PROJECTS, PROJECT_CATEGORIES, POPULAR_TAGS, filterProjects } from '../data/projectsData.js'
import { assetUrl } from '../utils/assetUrl.js'
import { Icon } from './Icons.jsx'
import { ProjectDrawer } from './ProjectDrawer.jsx'

function ProjectCard({ project, lang, activeTag, onSelect, onTagClick }) {
  const isJp = lang === 'jp'
  const copy = isJp ? project.jp : project.en
  const walkthroughSubject = isJp
    ? `【設計・コード解説面談のご相談】${project.jp.title}`
    : `Walkthrough Request: ${project.en.title}`
  const walkthroughMailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(walkthroughSubject)}`

  return (
    <article className="project-card manga-card" data-testid="project-card">
      <div className="project-thumb-wrap">
        <img
          src={assetUrl(project.thumbnail)}
          alt={copy.title}
          width="960"
          height="600"
          className="project-thumb"
          loading="lazy"
        />
        <span className="project-period-chip">{project.period}</span>
        <div className="project-metric-overlay manga-metric-burst">
          <span className="project-metric-val tabular-num">{project.metric.value}</span>
          <span className="project-metric-unit">{isJp ? project.metric.unit.jp : project.metric.unit.en}</span>
        </div>
      </div>

      <div className="project-body">
        <h3 className="project-title">{copy.title}</h3>
        <p className="project-subtitle">{copy.subtitle}</p>

        <div className="star-list" aria-label={isJp ? 'プロジェクトSTAR要約' : 'STAR project summary'}>
          <div className="star-row">
            <span className="star-key">{isJp ? '背景 (S)' : 'Situation'}</span>
            <span className="star-val">{copy.star.situation}</span>
          </div>
          <div className="star-row">
            <span className="star-key">{isJp ? '課題 (T)' : 'Task'}</span>
            <span className="star-val">{copy.star.task}</span>
          </div>
          <div className="star-row">
            <span className="star-key">{isJp ? '取り組み (A)' : 'Action'}</span>
            <span className="star-val">{copy.star.action}</span>
          </div>
          <div className="star-row star-row-result">
            <span className="star-key">{isJp ? '成果 (R)' : 'Result'}</span>
            <span className="star-val">{copy.star.result}</span>
          </div>
        </div>

        <div className="project-tags">
          {project.tags.map((tag) => {
            const isActive = activeTag && activeTag.toLowerCase() === tag.toLowerCase()
            return (
              <button
                key={tag}
                type="button"
                className={`project-tag ${isActive ? 'is-active' : ''}`}
                aria-pressed={Boolean(isActive)}
                style={{ cursor: 'pointer' }}
                onClick={() => onTagClick(tag)}
                title={isJp ? `${tag} で絞り込む` : `Filter by ${tag}`}
              >
                {tag}
              </button>
            )
          })}
        </div>

        {project.links.privateNote && (
          <div className="private-build-note">
            <Icon name="lock" size={13} />{' '}
            <span>{isJp ? project.links.privateNote.jp : project.links.privateNote.en}</span>
          </div>
        )}

        <div className="project-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onSelect(project)}
          >
            <span>{isJp ? '詳細を見る' : 'Read in detail'}</span>
          </button>

          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Icon name="github" size={15} />
              <span>GitHub</span>
            </a>
          )}

          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Icon name="external" size={15} />
              <span>{isJp ? '公開デモ' : 'Live Demo'}</span>
            </a>
          )}

          {project.links.huggingface && (
            <a
              href={project.links.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Icon name="huggingface" size={15} />
              <span>Hugging Face</span>
            </a>
          )}

          {project.links.privateNote && (
            <a href={walkthroughMailto} className="btn-outline">
              <Icon name="mail" size={15} />
              <span>{isJp ? '解説面談依頼' : 'Request Walkthrough'}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection({ lang = 'en' }) {
  const [category, setCategory] = useState('all')
  const [activeTag, setActiveTag] = useState(null)
  const [query, setQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const isJp = lang === 'jp'

  const categoryCounts = useMemo(() => {
    const counts = { all: PROJECTS.length }
    for (const c of PROJECT_CATEGORIES) {
      if (c.id !== 'all') {
        counts[c.id] = PROJECTS.filter((p) => p.category === c.id).length
      }
    }
    return counts
  }, [])

  const filtered = useMemo(
    () => filterProjects(PROJECTS, { category, tag: activeTag, query, lang }),
    [category, activeTag, query, lang],
  )

  const isUnfiltered = category === 'all' && !activeTag && !query.trim()
  const flagships = filtered.filter((p) => p.featured)
  const archive = filtered.filter((p) => !p.featured)
  const isCustomActiveTag =
    activeTag && !POPULAR_TAGS.some((t) => t.toLowerCase() === activeTag.toLowerCase())

  const resetFilters = () => {
    setCategory('all')
    setActiveTag(null)
    setQuery('')
  }

  return (
    <section id="projects" className="page-section">
      <div className="shell-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">{isJp ? 'プロジェクト' : 'Projects'}</h2>
            <p className="section-desc">
              {isJp
                ? 'これまでに構築したプロジェクトを「背景(S)・課題(T)・取り組み(A)・成果(R)」で簡潔にまとめています。カテゴリや技術タグで絞り込めます。'
                : 'What I built, the problem behind each system, the engineering decisions I made, and the measurable results.'}
            </p>
          </div>
          <span className="manga-vol-stamp tabular-num" aria-hidden="true">
            VOL.02 // WORK
          </span>
        </div>

        <div className="filter-panel">
          <div className="category-tabs" role="group" aria-label={isJp ? '領域カテゴリ絞り込み' : 'Filter by domain category'}>
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="cat-tab"
                aria-pressed={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {isJp ? cat.jp : cat.en} ({categoryCounts[cat.id] || 0})
              </button>
            ))}
          </div>

          <div className="filter-secondary-row">
            <div className="tag-filter-row" role="group" aria-label={isJp ? '技術タグ絞り込み' : 'Filter by technology tag'}>
              {POPULAR_TAGS.map((tag) => {
                const pressed = activeTag && activeTag.toLowerCase() === tag.toLowerCase()
                return (
                  <button
                    key={tag}
                    type="button"
                    className="tag-pill-btn"
                    aria-pressed={Boolean(pressed)}
                    onClick={() => setActiveTag(pressed ? null : tag)}
                  >
                    #{tag}
                  </button>
                )
              })}

              {isCustomActiveTag && (
                <button
                  type="button"
                  className="tag-pill-btn"
                  aria-pressed="true"
                  onClick={() => setActiveTag(null)}
                >
                  #{activeTag} ×
                </button>
              )}

              {!isUnfiltered && (
                <button
                  type="button"
                  className="btn-outline"
                  style={{ minHeight: '30px', padding: '4px 10px', fontSize: '12px' }}
                  onClick={resetFilters}
                >
                  {isJp ? '絞り込み解除' : 'Clear filters'}
                </button>
              )}
            </div>

            <div className="search-box-wrap">
              <Icon name="search" size={15} />
              <input
                type="search"
                className="search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isJp
                    ? 'キーワード・技術名で検索 (例: BioBERT, 水耕栽培)...'
                    : 'Search metrics, tools, or keywords (e.g., BioBERT, TPU)...'
                }
                aria-label={isJp ? 'プロジェクト検索' : 'Search projects'}
              />
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-filter-state">
            <p style={{ margin: '0 0 12px', fontWeight: 700, color: 'var(--ink-strong)' }}>
              {isJp
                ? '条件に一致するプロジェクトが見つかりませんでした。'
                : 'No projects matched that exact combination of category, tag, and keyword.'}
            </p>
            <button type="button" className="btn-primary" onClick={resetFilters}>
              {isJp ? 'すべてのフィルターを解除' : 'Reset all filters'}
            </button>
          </div>
        ) : isUnfiltered ? (
          <>
            <h3 className="tier-heading">
              <span>{isJp ? '注目プロジェクト' : 'Featured Work'}</span>
            </h3>
            <div className="flagship-grid">
              {flagships.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  lang={lang}
                  activeTag={activeTag}
                  onSelect={setSelectedProject}
                  onTagClick={(t) =>
                    setActiveTag((prev) => (prev && prev.toLowerCase() === t.toLowerCase() ? null : t))
                  }
                />
              ))}
            </div>

            <h3 className="tier-heading">
              <span>{isJp ? 'その他のプロジェクト' : 'More Projects'}</span>
            </h3>
            <div className="archive-grid">
              {archive.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  lang={lang}
                  activeTag={activeTag}
                  onSelect={setSelectedProject}
                  onTagClick={(t) =>
                    setActiveTag((prev) => (prev && prev.toLowerCase() === t.toLowerCase() ? null : t))
                  }
                />
              ))}
            </div>
          </>
        ) : (
          <div className="flagship-grid">
            {filtered.map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                lang={lang}
                activeTag={activeTag}
                onSelect={setSelectedProject}
                onTagClick={(t) =>
                  setActiveTag((prev) => (prev && prev.toLowerCase() === t.toLowerCase() ? null : t))
                }
              />
            ))}
          </div>
        )}
      </div>

      <ProjectDrawer
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
