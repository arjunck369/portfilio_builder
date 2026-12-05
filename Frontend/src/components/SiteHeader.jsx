import { Link, useLocation } from 'react-router-dom'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const actionTo = pathname.startsWith('/templates/') ? '/builder' : pathname === '/' ? '/templates' : '/builder'
  const actionLabel = pathname.startsWith('/templates/') ? 'Use this template' : pathname === '/' ? 'Explore templates' : 'Start building'

  return (
    <header className="site-header">
      <Link className="site-brand" to="/" aria-label="Morrow home"><span className="site-brand-mark">m</span><span>morrow</span></Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/templates">Templates</Link>
        <a href="/#how-it-works">How it works</a>
        <Link className="site-login-link" to="/login">Log in</Link>
        <Link className="site-header-cta" to={actionTo}>{actionLabel}<span>↗</span></Link>
      </nav>
    </header>
  )
}