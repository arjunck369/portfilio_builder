import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import PortfolioEditor from './components/PortfolioEditor'
import PortfolioPreview from './components/PortfolioPreview'
import SiteHeader from './components/SiteHeader'
import TemplateShowcase from './components/TemplateShowcase'
import { defaultPortfolio, portfolioTemplates } from './data/portfolioTemplates'
import LoginPage from './pages/LoginPage'
import './App.css'

function HomePage() {
  return (
    <main className="marketing-page">
      <SiteHeader />
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="eyebrow"><i /> YOUR WORK, BEAUTIFULLY PRESENTED</span>
          <h1>A portfolio that feels <em>like you.</em></h1>
          <p>Make a thoughtful home for your work. Pick a template, add your story, and share it with the world.</p>
          <div className="hero-actions">
            <Link className="button-primary" to="/templates">Explore templates <span>↗</span></Link>
            <a className="button-quiet" href="#how-it-works">How it works <span>↓</span></a>
          </div>
          <p className="trust-note"><span>★★★★★</span> Free to start. No code needed.</p>
        </div>
        <div className="home-hero-art" aria-label="Portfolio template preview">
          <div className="hero-art-orbit orbit-one" />
          <div className="hero-art-orbit orbit-two" />
          <PortfolioPreview portfolio={defaultPortfolio} template={portfolioTemplates[0]} compact />
          <div className="floating-note"><span>✓</span><div><b>Made yours</b><small>Ready when you are</small></div></div>
        </div>
      </section>

      <section className="home-template-section">
        <div className="section-heading">
          <div><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Find your starting point</h2></div>
          <Link className="text-link" to="/templates">See all templates <span>↗</span></Link>
        </div>
        <div className="template-grid">
          {portfolioTemplates.slice(0, 3).map((template) => <TemplateShowcase key={template.slug} template={template} />)}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Your next chapter,<br /><em>in three steps.</em></h2></div>
        <div className="how-steps">
          <article><span>01</span><h3>Choose a template</h3><p>Start with a layout made for creatives and the work they do.</p></article>
          <article><span>02</span><h3>Make it yours</h3><p>Add your introduction, projects, and the details that matter.</p></article>
          <article><span>03</span><h3>Share your work</h3><p>Preview your portfolio and keep your draft saved in this browser.</p></article>
        </div>
      </section>
      <MarketingFooter />
    </main>
  )
}

function TemplatesPage() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(portfolioTemplates.map((template) => template.category))]
  const visibleTemplates = category === 'All'
    ? portfolioTemplates
    : portfolioTemplates.filter((template) => template.category === category)

  return (
    <main className="marketing-page">
      <SiteHeader />
      <section className="templates-intro">
        <Link className="back-link" to="/">← Back home</Link>
        <span className="eyebrow">THE TEMPLATE LIBRARY</span>
        <h1>A good fit for <em>your kind of work.</em></h1>
        <p>Each template is a considered starting point. Choose one and shape it around your story.</p>
        <div className="filter-row" aria-label="Filter templates">
          {categories.map((item) => (
            <button className={`filter-chip${category === item ? ' active' : ''}`} key={item} onClick={() => setCategory(item)} type="button">
              {item}
            </button>
          ))}
        </div>
      </section>
      <section className="template-library">
        {visibleTemplates.map((template) => <TemplateShowcase key={template.slug} template={template} />)}
      </section>
      <MarketingFooter />
    </main>
  )
}

function TemplateDetailPage() {
  const { slug } = useParams()
  const template = portfolioTemplates.find((item) => item.slug === slug)
  if (!template) {
    return <main className="marketing-page"><SiteHeader /><section className="not-found-page"><span className="eyebrow">TEMPLATE NOT FOUND</span><h1>That page has moved.</h1><Link className="button-primary" to="/templates">Browse templates</Link></section><MarketingFooter /></main>
  }

  return (
    <main className="marketing-page">
      <SiteHeader />
      <section className="template-detail">
        <div className="template-detail-copy">
          <Link className="back-link" to="/templates">← All templates</Link>
          <span className="eyebrow">{template.category.toUpperCase()} TEMPLATE</span>
          <h1>{template.name}</h1>
          <p>{template.description}</p>
          <div className="template-tags">{template.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <Link className="button-primary" to={`/builder?template=${template.slug}`}>Use this template <span>↗</span></Link>
        </div>
        <PortfolioPreview portfolio={defaultPortfolio} template={template} />
      </section>
      <MarketingFooter />
    </main>
  )
}

function readSavedPortfolio() {
  try {
    const saved = window.localStorage.getItem('morrow-portfolio')
    return saved ? { ...defaultPortfolio, ...JSON.parse(saved) } : defaultPortfolio
  } catch (error) {
    console.error('Could not read the saved portfolio draft.', error)
    return defaultPortfolio
  }
}

function BuilderPage() {
  const [searchParams] = useSearchParams()
  const [portfolio, setPortfolio] = useState(readSavedPortfolio)
  const [selectedSlug, setSelectedSlug] = useState(() => {
    const requestedTemplate = searchParams.get('template')
    return portfolioTemplates.some((template) => template.slug === requestedTemplate)
      ? requestedTemplate
      : portfolioTemplates[0].slug
  })
  const [saveMessage, setSaveMessage] = useState('')
  const template = portfolioTemplates.find((item) => item.slug === selectedSlug) ?? portfolioTemplates[0]

  function saveDraft() {
    try {
      window.localStorage.setItem('morrow-portfolio', JSON.stringify(portfolio))
      setSaveMessage('Draft saved in this browser.')
    } catch (error) {
      console.error('Could not save the portfolio draft.', error)
      setSaveMessage('Could not save your draft. Check your browser storage settings.')
    }
  }

  return (
    <main className="portfolio-builder" style={{ '--portfolio-accent': template.accent }}>
      <header className="builder-topbar">
        <div className="builder-brand-group">
          <Link className="builder-brand" to="/"><span>m</span> morrow</Link>
          <i />
          <Link className="builder-back" to={`/templates/${template.slug}`}>← Back to {template.name}</Link>
        </div>
        <div className="builder-top-actions">
          <span className="builder-save-status" role="status">{saveMessage}</span>
          <button className="builder-save-button" onClick={saveDraft} type="button">Save draft</button>
          <button className="builder-publish-button" onClick={() => setSaveMessage('Publishing is not connected yet. Your draft is ready to save.')} type="button">Publish ↗</button>
        </div>
      </header>
      <div className="builder-layout">
        <PortfolioEditor
          portfolio={portfolio}
          onChange={setPortfolio}
          selectedTemplate={selectedSlug}
          onSelectTemplate={setSelectedSlug}
        />
        <section className="builder-preview-area">
          <div className="preview-toolbar"><span>LIVE PREVIEW</span><span className="preview-device">▣ &nbsp; Desktop</span></div>
          <PortfolioPreview portfolio={portfolio} template={template} />
          <p className="preview-caption">Your changes appear here as you edit.</p>
        </section>
      </div>
    </main>
  )
}

function MarketingFooter() {
  return <footer className="marketing-footer"><Link className="site-brand" to="/"><span className="site-brand-mark">m</span> morrow</Link><span>Make room for good work.</span><Link to="/templates">Templates</Link></footer>
}

function AppRoutes() {
  const location = useLocation()
  return (
    <Routes location={location}>
      <Route path="/" element={<HomePage />} />
      <Route path="/templates" element={<TemplatesPage />} />
      <Route path="/templates/:slug" element={<TemplateDetailPage />} />
      <Route path="/builder" element={<BuilderPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<main className="not-found-page"><h1>Page not found</h1><Link className="button-primary" to="/">Go home</Link></main>} />
    </Routes>
  )
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
