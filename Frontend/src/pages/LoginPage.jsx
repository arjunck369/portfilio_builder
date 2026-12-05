import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Sign-in is not connected to an authentication service yet. Your credentials were not sent.')
  }

  return (
    <main className="login-page">
      <section className="login-story">
        <Link className="site-brand" to="/" aria-label="Morrow home"><span className="site-brand-mark">m</span><span>morrow</span></Link>
        <div className="login-story-copy">
          <span className="eyebrow">YOUR WORK, YOUR SPACE</span>
          <h1>Good work deserves a place to <em>grow.</em></h1>
          <p>Pick up where you left off and keep shaping a portfolio that feels like you.</p>
        </div>
        <div className="login-story-card">
          <span className="login-card-mark">✳</span>
          <div><b>A little more you.</b><small>Your portfolio is waiting whenever you are.</small></div>
        </div>
        <span className="login-story-footer">Make room for good work.</span>
      </section>

      <section className="login-form-side">
        <Link className="login-back-link" to="/">← Back to Morrow</Link>
        <div className="login-card">
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to Morrow</h2>
          <p className="login-intro">Continue building your portfolio.</p>
          <form onSubmit={handleSubmit}>
            <label className="login-field" htmlFor="login-email">Email address
              <input id="login-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <label className="login-field" htmlFor="login-password">Password
              <span className="password-input-wrap">
                <input id="login-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" required />
                <button className="password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>
            <div className="login-options">
              <label className="remember-option"><input type="checkbox" name="remember" /> <span>Remember me</span></label>
              <span className="login-help-text">Need help? Contact support</span>
            </div>
            <button className="login-submit" type="submit">Sign in <span>↗</span></button>
            <p className="login-status" role="status" aria-live="polite">{message}</p>
          </form>
          <div className="login-divider"><span>NEW TO MORROW?</span></div>
          <Link className="login-create-link" to="/templates">Explore free templates <span>↗</span></Link>
        </div>
        <p className="login-legal">By continuing, you agree to our <a href="mailto:hello@morrow.example?subject=Terms">Terms</a> and <a href="mailto:hello@morrow.example?subject=Privacy">Privacy Policy</a>.</p>
      </section>
    </main>
  )
}
