import { useEffect, useState } from 'react'
import { content, shared } from './content'

const TIMELINE_START_YEAR = 2020

function getInitialLanguage() {
  try {
    return window.localStorage.getItem('portfolio-language:v3') === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

function updateMeta(selector, value) {
  document.querySelector(selector)?.setAttribute('content', value)
}

function ExternalIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
    </svg>
  )
}

// Three staggered schedule bars: the planning-board mark used across the page.
function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="7" width="13" height="4" rx="2" className="track-fill-procurement" />
      <rect x="10" y="14" width="15" height="4" rx="2" className="track-fill-operations" />
      <rect x="15" y="21" width="13" height="4" rx="2" className="track-fill-digital" />
    </svg>
  )
}

function monthIndex([year, month]) {
  return (year - TIMELINE_START_YEAR) * 12 + (month - 1)
}

function CareerTimeline({ copy }) {
  const today = new Date()
  const todayPoint = [today.getFullYear(), today.getMonth() + 1]
  const endYear = today.getFullYear() + 1
  const span = (endYear - TIMELINE_START_YEAR) * 12
  const toPercent = (point) => (monthIndex(point) / span) * 100
  const todayPercent = toPercent(todayPoint) + ((today.getDate() - 1) / 31 / span) * 100
  const years = Array.from({ length: endYear - TIMELINE_START_YEAR + 1 }, (_, index) => TIMELINE_START_YEAR + index)

  const rows = [
    ...copy.experience.map((item, index) => ({
      ...shared.experienceTimeline[index],
      key: `exp-${index}`,
      href: `#exp-${index}`,
      title: item.role,
      detail: item.company,
      date: item.date,
    })),
    ...copy.education.map((item, index) => ({
      ...shared.educationTimeline[index],
      track: 'education',
      key: `edu-${index}`,
      href: '#education',
      title: item.degree,
      detail: item.school,
      date: item.date,
    })),
  ].sort((a, b) => monthIndex(a.start) - monthIndex(b.start))

  return (
    <figure className="timeline-chart" style={{ '--today': `${todayPercent}%`, '--years': years.length - 1 }}>
      <figcaption>
        <h2>{copy.chart.title}</h2>
        <p>{copy.chart.caption}</p>
      </figcaption>

      <div className="chart-body">
        <div className="chart-axis" aria-hidden="true">
          {years.slice(0, -1).map((year) => (
            <span key={year} style={{ insetInlineStart: `${toPercent([year, 1])}%` }}>
              {year}
            </span>
          ))}
        </div>

        <ol className="chart-rows">
          {rows.map((row, index) => {
            const start = toPercent(row.start)
            const end = row.end ? toPercent([row.end[0], row.end[1] + 1]) : todayPercent
            const ongoing = !row.end
            return (
              <li key={row.key} style={{ '--row': index }}>
                <span className="chart-label">
                  <strong>{row.title}</strong>
                  <span>{row.detail}</span>
                </span>
                <span className="chart-lane">
                  <a
                    className={`chart-bar track-${row.track}${ongoing ? ' is-ongoing' : ''}`}
                    href={row.href}
                    style={{ insetInlineStart: `${start}%`, width: `${Math.max(end - start, 1.4)}%` }}
                    aria-label={`${row.title}, ${row.detail}, ${row.date}${ongoing ? `, ${copy.chart.ongoing}` : ''}`}
                  />
                </span>
              </li>
            )
          })}
        </ol>

        <div className="chart-today" aria-hidden="true">
          <span className="chart-today-line" />
          <span className="chart-today-label">{copy.chart.today}</span>
        </div>
      </div>

      <ul className="chart-legend">
        {Object.entries(copy.tracks).map(([track, label]) => (
          <li key={track}>
            <span className={`legend-swatch track-${track}`} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const copy = content[language]
  const isArabic = language === 'ar'

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    document.title = copy.meta.title
    updateMeta('meta[name="description"]', copy.meta.description)
    updateMeta('meta[property="og:title"]', copy.meta.title)
    updateMeta('meta[property="og:description"]', copy.meta.description)
    updateMeta('meta[name="twitter:title"]', copy.meta.title)
    updateMeta('meta[name="twitter:description"]', copy.meta.description)
    try {
      window.localStorage.setItem('portfolio-language:v3', language)
    } catch {
      // Language persistence is optional.
    }
  }, [copy.meta.description, copy.meta.title, isArabic, language])

  return (
    <>
      <a className="skip-link" href="#about">{copy.skip}</a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label={copy.name}>
          <BrandMark />
          <span className="brand-copy"><strong>{copy.name}</strong><small>{copy.brandRole}</small></span>
        </a>
        <nav aria-label={copy.navigationLabel}>
          {copy.nav.map((item, index) => <a key={item} href={`#${copy.navIds[index]}`}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-cv" href={copy.downloadHref} download>{copy.cvShort}<DownloadIcon /></a>
          <button className="language-button" type="button" aria-label={copy.languageLabel} onClick={() => setLanguage(isArabic ? 'en' : 'ar')}>
            {copy.language}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-head">
            <p className="availability"><span aria-hidden="true" />{copy.availability}</p>
            <h1 id="hero-title"><span className="hero-name">{copy.name}</span>{copy.role}</h1>
          </div>
          <div className="hero-side">
            <p className="hero-intro">{copy.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href={`mailto:${shared.email}`}>{copy.contact}</a>
              <a className="button secondary" href={copy.downloadHref} download>{copy.download}<DownloadIcon /></a>
            </div>
            <ul className="contact-row">
              <li><a href={shared.linkedin} target="_blank" rel="me noreferrer">LinkedIn<ExternalIcon /></a></li>
              <li><a href={shared.github} target="_blank" rel="me noreferrer">GitHub<ExternalIcon /></a></li>
              <li><a href={`mailto:${shared.email}`}>{shared.email}</a></li>
              <li><a href={shared.phoneHref} dir="ltr">{shared.phone}</a></li>
            </ul>
          </div>
          <CareerTimeline copy={copy} />
        </section>

        <section className="section section-shell" id="about" aria-labelledby="about-title">
          <h2 className="section-title" id="about-title">{copy.sections.about}</h2>
          <div className="about-layout">
            <div>
              <p className="profile-copy">{copy.summary}</p>
              <dl className="signal-list">
                {copy.signals.map((item) => (
                  <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
                ))}
              </dl>
            </div>
            <ul className="focus-list">
              {copy.focus.map((item, index) => (
                <li key={item.title} className={`track-${shared.focusTracks[index]}`}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-shell">
            <h2 className="section-title" id="experience-title">{copy.sections.experience}</h2>
            <ol className="experience-list">
              {copy.experience.map((item, index) => (
                <li
                  id={`exp-${index}`}
                  className={`experience-entry track-${shared.experienceTimeline[index].track}`}
                  key={`${item.company}-${item.date}`}
                >
                  <div className="experience-meta">
                    <time>{item.date}</time>
                    <span>{item.place}</span>
                    {item.current && <span className="current-badge">{copy.currentBadge}</span>}
                  </div>
                  <div className="experience-content">
                    <h3>{item.role}</h3>
                    <p className="company">{item.company}</p>
                    <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-shell">
            <div className="section-intro-row">
              <h2 className="section-title" id="projects-title">{copy.sections.projects}</h2>
              <p className="section-intro">{copy.projectsIntro}</p>
            </div>
            <div className="project-grid">
              {shared.projects.map((project) => {
                const projectCopy = copy.projectCopy[project.id]
                const image = project.id === 'aether' ? 'aether' : `${project.id}-${language}`
                return (
                  <article className="project-card" key={project.id}>
                    <a className="project-shot" href={project.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                      <img src={`/projects/${image}.webp`} alt="" width="960" height="600" loading="lazy" decoding="async" />
                    </a>
                    <div className="project-body">
                      <p className="project-type">{projectCopy.type}</p>
                      <h3>{projectCopy.title}</h3>
                      <p>{projectCopy.description}</p>
                      <ul className="tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                      <div className="project-links">
                        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${copy.visit}: ${projectCopy.title}`}>{copy.visit}<ExternalIcon /></a>
                        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${copy.source}: ${projectCopy.title}`}>{copy.source}<ExternalIcon /></a>}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section section-shell" id="skills" aria-labelledby="skills-title">
          <h2 className="section-title" id="skills-title">{copy.sections.skills}</h2>
          <div className="skills-grid">
            {copy.skillGroups.map((group, index) => (
              <article key={group.title} className={shared.skillTracks[index] ? `track-${shared.skillTracks[index]}` : undefined}>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education" aria-labelledby="education-title">
          <div className="section-shell">
            <h2 className="section-title" id="education-title">{copy.sections.education}</h2>
            <div className="education-grid">
              <div className="education-list">
                {copy.education.map((item) => (
                  <article className="degree-card" key={`${item.school}-${item.date}`}>
                    <time>{item.date}</time>
                    <h3>{item.degree}</h3>
                    <p className="degree-school"><strong>{item.school}</strong> {item.place}</p>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
              <ul className="academic-list">
                {copy.academic.map((item) => (
                  <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-copy">
          <p className="footer-kicker">{copy.footerKicker}</p>
          <h2>{copy.footer}</h2>
        </div>
        <div className="footer-actions">
          <a className="button light" href={`mailto:${shared.email}`}>{copy.contact}</a>
          <a href={shared.phoneHref} dir="ltr">{shared.phone}</a>
          <a href={shared.linkedin} target="_blank" rel="me noreferrer">LinkedIn</a>
          <a href={shared.github} target="_blank" rel="me noreferrer">GitHub</a>
        </div>
        <span className="copyright">© 2026 {copy.name}</span>
      </footer>
    </>
  )
}
