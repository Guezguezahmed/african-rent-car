import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiX, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import './AuthModal.css'

// ─── Social OAuth Buttons ─────────────────────────────────────────────────────
function SocialOAuthButtons({ loading }) {
  const handleGoogleClick = () => {
    // Redirect browser to NestJS Google OAuth 2.0 Authorization Endpoint
    window.location.href = 'http://localhost:3000/api/auth/google'
  }

  const handleFacebookClick = () => {
    // Redirect browser to NestJS Facebook OAuth 2.0 Authorization Endpoint
    window.location.href = 'http://localhost:3000/api/auth/facebook'
  }

  return (
    <div className="am-social-wrap" style={{ marginTop: 12 }}>
      <div className="am-divider">
        <span>OU</span>
      </div>

      <div className="am-social-buttons">
        <button
          type="button"
          className="am-social-btn am-social-btn--google"
          onClick={handleGoogleClick}
          disabled={loading}
        >
          <svg className="am-social-icon" width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Continuer avec Google</span>
        </button>

        <button
          type="button"
          className="am-social-btn am-social-btn--facebook"
          onClick={handleFacebookClick}
          disabled={loading}
        >
          <svg className="am-social-icon" width="18" height="18" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          <span>Continuer avec Facebook</span>
        </button>
      </div>
    </div>
  )
}

// ─── Register Panel ───────────────────────────────────────────────────────────
function RegisterPanel({ onSwitch, onSubmit, onOAuth, loading, error }) {
  const { t } = useLanguage()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', phone: '', age: '', agree: false })
  const [showPw, setShowPw] = useState(false)
  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.age || Number(form.age) < 18) {
      onSubmit({ ...form, _ageError: true })
      return
    }
    onSubmit(form)
  }

  return (
    <div className="am-panel am-panel--form">
      <div className="am-panel__inner">
        <div className="am-logo">
          <svg width="22" height="22" viewBox="0 0 34 34" fill="none">
            <circle cx="17" cy="17" r="17" fill="#f97316"/>
            <path d="M7 20h20M9 20L11 15c1-2 2.5-3 5-3h6c2.5 0 4 1 5 3l2 5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="12" cy="22" r="2" stroke="white" strokeWidth="1.8"/>
            <circle cx="22" cy="22" r="2" stroke="white" strokeWidth="1.8"/>
          </svg>
          <span>Tunisia Car Rental</span>
        </div>

        <h2 className="am-title">{t('auth.registerTitle', 'Créer un compte')}</h2>

        {error && (
          <div className="am-error">
            <FiAlertCircle size={13} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="am-form" noValidate>
          <div className="am-row-two">
            <div className="am-field">
              <label className="am-label">{t('auth.firstName', 'Prénom')}</label>
              <input className="am-input" type="text" placeholder="Mohamed" value={form.firstName} onChange={set('firstName')} required autoComplete="given-name" />
            </div>
            <div className="am-field">
              <label className="am-label">{t('auth.lastName', 'Nom')}</label>
              <input className="am-input" type="text" placeholder="Ben Ali" value={form.lastName} onChange={set('lastName')} required autoComplete="family-name" />
            </div>
          </div>

          <div className="am-field">
            <label className="am-label">{t('auth.email', 'Adresse email')}</label>
            <input className="am-input" type="email" placeholder="vous@exemple.com" value={form.email} onChange={set('email')} required autoComplete="email" />
          </div>

          <div className="am-field">
            <label className="am-label">{t('auth.phone', 'Téléphone')}</label>
            <input className="am-input" type="tel" placeholder="+216 98 765 432" value={form.phone} onChange={set('phone')} autoComplete="tel" />
          </div>

          <div className="am-field">
            <label className="am-label">{t('auth.age', 'Âge du conducteur')}</label>
            <input className="am-input" type="number" placeholder="ex: 25" min={18} max={99} value={form.age} onChange={set('age')} required />
          </div>

          <div className="am-field">
            <div className="am-label-row">
              <label className="am-label">{t('auth.password', 'Mot de passe')}</label>
            </div>
            <div className="am-pw-wrap">
              <input className="am-input" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={set('password')} required autoComplete="new-password" />
              <button type="button" className="am-eye" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                {showPw ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
              </button>
            </div>
          </div>

          <label className="am-check">
            <input type="checkbox" checked={form.agree} onChange={set('agree')} required />
            <span>J'accepte les Conditions</span>
          </label>

          <button className="am-submit" type="submit" disabled={loading || !form.agree}>
            {loading ? <span className="am-spinner" /> : t('auth.registerBtn', 'S’inscrire')}
          </button>
        </form>

        <SocialOAuthButtons onOAuth={onOAuth} loading={loading} />

        <p className="am-switch-text">
          {t('auth.hasAccount', 'Déjà un compte ?')}{' '}
          <button className="am-switch-btn" onClick={onSwitch} type="button">{t('auth.loginLink', 'Se connecter')}</button>
        </p>
      </div>
    </div>
  )
}

// ─── Login Panel ──────────────────────────────────────────────────────────────
function LoginPanel({ onSwitch, onSubmit, onOAuth, loading, error }) {
  const { t } = useLanguage()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <div className="am-panel am-panel--form">
      <div className="am-panel__inner">
        <div className="am-logo">
          <svg width="22" height="22" viewBox="0 0 34 34" fill="none">
            <circle cx="17" cy="17" r="17" fill="#f97316"/>
            <path d="M7 20h20M9 20L11 15c1-2 2.5-3 5-3h6c2.5 0 4 1 5 3l2 5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="12" cy="22" r="2" stroke="white" strokeWidth="1.8"/>
            <circle cx="22" cy="22" r="2" stroke="white" strokeWidth="1.8"/>
          </svg>
          <span>Tunisia Car Rental</span>
        </div>

        <h2 className="am-title">{t('auth.loginTitle', 'Connexion')}</h2>

        {error && (
          <div className="am-error">
            <FiAlertCircle size={13} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="am-form" noValidate>
          <div className="am-field">
            <label className="am-label">{t('auth.email', 'Adresse email')}</label>
            <input className="am-input" type="email" placeholder="vous@exemple.com" value={form.email} onChange={set('email')} required autoComplete="email" />
          </div>

          <div className="am-field">
            <div className="am-label-row">
              <label className="am-label">{t('auth.password', 'Mot de passe')}</label>
            </div>
            <div className="am-pw-wrap">
              <input className="am-input" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={set('password')} required autoComplete="current-password" />
              <button type="button" className="am-eye" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                {showPw ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
              </button>
            </div>
          </div>

          <button className="am-submit" type="submit" disabled={loading}>
            {loading ? <span className="am-spinner" /> : t('auth.loginBtn', 'Se connecter')}
          </button>
        </form>

        <SocialOAuthButtons onOAuth={onOAuth} loading={loading} />

        <p className="am-switch-text">
          {t('auth.noAccount', 'Pas encore de compte ?')}{' '}
          <button className="am-switch-btn" onClick={onSwitch} type="button">{t('auth.createOne', 'Créer un compte')}</button>
        </p>
      </div>
    </div>
  )
}

// ─── Image Panel ──────────────────────────────────────────────────────────────
function ImagePanel() {
  return (
    <div className="am-panel am-panel--image">
      <img
        src="/car_luxe.png"
        alt="Tunisia Car Rental"
        className="am-bg-img"
      />
      <div className="am-image-overlay" />
      <div className="am-image-content">
        <p className="am-image-tagline">Plus qu'une voiture.</p>
        <p className="am-image-tagline am-image-tagline--accent">C'est la liberté.</p>
        <p className="am-image-desc">
          Découvrez la Tunisie à votre rythme — des côtes de Hammamet aux dunes de Douz, avec le véhicule parfait.
        </p>
      </div>
    </div>
  )
}

// ─── Main Modal ───────────────────────────────────────────────────────────────
export default function AuthModal() {
  const { authModal, closeAuthModal, login, register, oauthLogin } = useAuth()
  const { open, mode: initialMode } = authModal
  const navigate = useNavigate()

  const [mode, setMode] = useState(initialMode)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [animating, setAnimating] = useState(false)
  const overlayRef = useRef(null)

  useEffect(() => {
    if (open) {
      setMode(initialMode)
      setError('')
      setLoading(false)
      setAnimating(false)
    }
  }, [open, initialMode])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  const switchMode = () => {
    if (animating) return
    setAnimating(true)
    setError('')
    setTimeout(() => {
      setMode(m => m === 'login' ? 'register' : 'login')
      setAnimating(false)
    }, 380)
  }

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) closeAuthModal()
  }

  const handleRegister = async (form) => {
    if (form._ageError) { setError("Veuillez entrer un âge valide (18 ans minimum)."); return }
    if (form.password.length < 8) { setError('Le mot de passe doit contenir au moins 8 caractères.'); return }
    setError(''); setLoading(true)
    try {
      await register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
        phone: form.phone || undefined,
        age: form.age ? Number(form.age) : undefined,
      })
      closeAuthModal()
    } catch (err) {
      const msg = err?.response?.data?.message
      setError(Array.isArray(msg) ? msg[0] : msg || 'Erreur lors de l\'inscription.')
    } finally { setLoading(false) }
  }

  const handleLogin = async (form) => {
    setError(''); setLoading(true)
    try {
      const loggedUser = await login(form.email, form.password)
      closeAuthModal()
      if (loggedUser?.role === 'admin') {
        navigate('/admin')
      }
    } catch (err) {
      const msg = err?.response?.data?.message
      setError(Array.isArray(msg) ? msg[0] : msg || 'Email ou mot de passe incorrect.')
    } finally { setLoading(false) }
  }

  const handleOAuth = async (oauthData) => {
    setError(''); setLoading(true)
    try {
      const loggedUser = await oauthLogin(oauthData)
      closeAuthModal()
      if (loggedUser?.role === 'admin') {
        navigate('/admin')
      }
    } catch (err) {
      const msg = err?.response?.data?.message
      setError(Array.isArray(msg) ? msg[0] : msg || 'Erreur lors de la connexion OAuth.')
    } finally { setLoading(false) }
  }

  const isLogin = mode === 'login'

  return (
    <div
      className="am-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={isLogin ? 'Connexion' : 'Créer un compte'}
    >
      <div className={`am-card ${isLogin ? 'am-card--login' : 'am-card--register'} ${animating ? 'am-card--animating' : ''}`}>

        <button className="am-close" onClick={closeAuthModal} aria-label="Fermer">
          <FiX size={18} />
        </button>

        <div className="am-slot am-slot--a">
          {isLogin
            ? <ImagePanel mode={mode} />
            : <RegisterPanel onSwitch={switchMode} onSubmit={handleRegister} onOAuth={handleOAuth} loading={loading} error={error} />
          }
        </div>

        <div className="am-slot am-slot--b">
          {isLogin
            ? <LoginPanel onSwitch={switchMode} onSubmit={handleLogin} onOAuth={handleOAuth} loading={loading} error={error} />
            : <ImagePanel mode={mode} />
          }
        </div>
      </div>
    </div>
  )
}
