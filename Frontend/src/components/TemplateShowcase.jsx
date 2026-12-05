import { Link } from 'react-router-dom'
import PortfolioPreview from './PortfolioPreview'
import { defaultPortfolio } from '../data/portfolioTemplates'
import './TemplateShowcase.css'

export default function TemplateShowcase({ template }) {
  return (
    <article className="template-card">
      <Link className="template-card-preview" to={`/templates/${template.slug}`} aria-label={`Preview ${template.name} template`}>
        <PortfolioPreview portfolio={defaultPortfolio} template={template} compact />
        <span className="free-pill">FREE</span>
      </Link>
      <div className="template-card-info">
        <div><span className="template-category">{template.category}</span><h3>{template.name}</h3></div>
        <Link className="text-link" to={`/templates/${template.slug}`}>Preview ↗</Link>
      </div>
      <p>{template.description}</p>
    </article>
  )
}