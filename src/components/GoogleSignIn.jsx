import { useState } from 'react'
import './GoogleSignIn.css'
import { supabase } from '../lib/supabase'

export default function GoogleSignIn({ disabled = false, showDivider = true }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function signIn() {
    if (busy || disabled) return

    setBusy(true)
    setError('')

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + '/',
          scopes: 'openid email profile',
          queryParams: {
            prompt: 'select_account'
          }
        }
      })

      if (error) throw error
    } catch {
      setError(
        'Unable to continue with Google. Please try again or use your existing account.'
      )
      setBusy(false)
    }
  }

  return (
    <div className="auth-google-section">
      <button
        type="button"
        className="auth-google-button"
        aria-label={busy ? 'Connecting to Google' : 'Sign in with Google'}
        aria-busy={busy}
        onClick={signIn}
        disabled={disabled || busy}
      >
        <img
          src="/images/google-signin-light.png"
          className="pk-google-light"
          alt=""
          draggable={false}
        />
        <img
          src="/images/google-signin-dark.png"
          className="pk-google-dark"
          alt=""
          draggable={false}
        />
      </button>

      {error && (
        <div className="auth-error" role="alert">
          {error}
        </div>
      )}

      {showDivider && (
        <div className="auth-google-divider">
          <span />
          <small>or continue with email or username</small>
          <span />
        </div>
      )}
    </div>
  )
}
