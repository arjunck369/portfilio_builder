export default function PortfolioPreview({ portfolio, template, compact = false }) {
  const initials = portfolio.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <article className={`portfolio-preview${compact ? ' compact' : ''}`} style={{ '--preview-bg': template.background, '--preview-accent': template.accent, '--preview-portrait': template.portrait }}>
      <div className="preview-browser"><i /><i /><i /><span>{portfolio.name.toLowerCase().replace(/\s+/g, '')}.site</span></div>
      <div className="preview-page">
        <div className="preview-page-nav"><b>{portfolio.name || 'Your name'}</b><span>WORK&nbsp;&nbsp;&nbsp; ABOUT&nbsp;&nbsp;&nbsp; CONTACT</span></div>
        <section className="preview-hero">
          <div className="preview-hero-copy">
            <span className="preview-kicker">{portfolio.location || 'Your location'} · {portfolio.role || 'Your role'}</span>
            <h2>Hello, I’m<br /><em>{portfolio.name || 'Your name'}.</em></h2>
            <p>{portfolio.bio}</p>
            <a href={`mailto:${portfolio.email}`}>LET’S TALK ↗</a>
          </div>
          <div className="preview-portrait" aria-label={`${initials || 'Your'} profile placeholder`}><span>{initials || 'AM'}</span></div>
        </section>
        <section className="preview-projects">
          <div className="preview-project-heading"><span>SELECTED WORK</span><span>2024 — 2025</span></div>
          {portfolio.projects.slice(0, compact ? 2 : 3).map((project, index) => (
            <div className="preview-project" key={`${project.title}-${index}`}>
              <span className={`project-swatch swatch-${index + 1}`} />
              <div><b>{project.title || 'Untitled project'}</b><small>{project.category || 'Project'} · {project.year}</small></div>
              <span className="project-arrow">↗</span>
            </div>
          ))}
        </section>
      </div>
    </article>
  )
}