import { useState } from 'react'
import { portfolioTemplates } from '../data/portfolioTemplates'

export default function PortfolioEditor({ portfolio, onChange, selectedTemplate, onSelectTemplate }) {
  const [activeTab, setActiveTab] = useState('profile')

  function updateField(event) {
    onChange({ ...portfolio, [event.target.name]: event.target.value })
  }

  function updateProject(index, field, value) {
    const projects = portfolio.projects.map((project, projectIndex) =>
      projectIndex === index ? { ...project, [field]: value } : project,
    )
    onChange({ ...portfolio, projects })
  }

  function addProject() {
    onChange({ ...portfolio, projects: [...portfolio.projects, { title: '', category: '', year: '' }] })
  }

  function removeProject(index) {
    onChange({ ...portfolio, projects: portfolio.projects.filter((_, projectIndex) => projectIndex !== index) })
  }

  return (
    <aside className="builder-sidebar">
      <div className="builder-sidebar-heading"><span className="eyebrow">YOUR PORTFOLIO</span><h1>Make it yours</h1><p>Changes show up in your preview as you go.</p></div>
      <div className="builder-tabs" role="tablist" aria-label="Portfolio editor sections">
        <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')} type="button" role="tab" aria-selected={activeTab === 'profile'}>◉ Profile</button>
        <button className={activeTab === 'projects' ? 'active' : ''} onClick={() => setActiveTab('projects')} type="button" role="tab" aria-selected={activeTab === 'projects'}>▤ Projects <small>{portfolio.projects.length}</small></button>
        <button className={activeTab === 'design' ? 'active' : ''} onClick={() => setActiveTab('design')} type="button" role="tab" aria-selected={activeTab === 'design'}>✳ Design</button>
      </div>

      {activeTab === 'profile' && (
        <section className="builder-editor-content" role="tabpanel">
          <div className="editor-section-title"><div><h2>Your introduction</h2><p>A little about you and what you do.</p></div><span>✧</span></div>
          <label className="profile-image-control"><span className="profile-initials">{portfolio.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span><span><b>Profile image</b><small>Initials are shown in this preview</small></span></label>
          <label className="builder-field">Your name<input name="name" value={portfolio.name} onChange={updateField} maxLength={60} /></label>
          <label className="builder-field">Your role<input name="role" value={portfolio.role} onChange={updateField} maxLength={80} /></label>
          <div className="builder-field-row">
            <label className="builder-field">Location<input name="location" value={portfolio.location} onChange={updateField} maxLength={80} /></label>
            <label className="builder-field">Email<input name="email" type="email" value={portfolio.email} onChange={updateField} maxLength={120} /></label>
          </div>
          <label className="builder-field">Your introduction<textarea name="bio" value={portfolio.bio} onChange={updateField} rows="4" maxLength={280} /><small className="field-note">{portfolio.bio.length}/280</small></label>
        </section>
      )}

      {activeTab === 'projects' && (
        <section className="builder-editor-content" role="tabpanel">
          <div className="editor-section-title"><div><h2>Selected projects</h2><p>Show the work you’re proud of.</p></div><button className="add-project-button" onClick={addProject} type="button">＋ Add project</button></div>
          {portfolio.projects.map((project, index) => (
            <article className="builder-project-form" key={index}>
              <div className="project-form-title"><span>{String(index + 1).padStart(2, '0')}</span><b>Project {index + 1}</b><button aria-label={`Remove project ${index + 1}`} onClick={() => removeProject(index)} type="button">×</button></div>
              <label className="builder-field">Project name<input value={project.title} onChange={(event) => updateProject(index, 'title', event.target.value)} maxLength={80} /></label>
              <div className="builder-field-row"><label className="builder-field">Category<input value={project.category} onChange={(event) => updateProject(index, 'category', event.target.value)} maxLength={60} /></label><label className="builder-field">Year<input value={project.year} onChange={(event) => updateProject(index, 'year', event.target.value)} maxLength={4} /></label></div>
            </article>
          ))}
          <button className="add-project-wide" onClick={addProject} type="button">＋ Add another project</button>
        </section>
      )}

      {activeTab === 'design' && (
        <section className="builder-editor-content" role="tabpanel">
          <div className="editor-section-title"><div><h2>Choose a look</h2><p>You can change your template any time.</p></div><span>✳</span></div>
          <div className="design-template-list">
            {portfolioTemplates.map((template) => (
              <button className={`design-template${selectedTemplate === template.slug ? ' selected' : ''}`} key={template.slug} onClick={() => onSelectTemplate(template.slug)} type="button">
                <span className="design-template-swatch" style={{ background: template.background, '--swatch-accent': template.accent }}><i /><b /></span>
                <span className="design-template-info"><strong>{template.name}</strong><small>{template.category} · {template.tags[0]}</small></span>
                <span className="design-template-check">{selectedTemplate === template.slug ? '✓' : ''}</span>
              </button>
            ))}
          </div>
          <div className="design-note"><span>✧</span><p>Your content stays the same when you switch templates. Only the look changes.</p></div>
        </section>
      )}
      <footer className="editor-footer"><span>Saved drafts stay on this device.</span><span>Made with <b>♥</b> and Morrow</span></footer>
    </aside>
  )
}