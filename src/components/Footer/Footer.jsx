import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMapPin, FiSend, FiFacebook, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi'
import './Footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!email) return
    // In production: call a newsletter API endpoint
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <footer className="footer">
      <div className="footer__top container">
        {/* Brand column */}
        <div className="footer__col footer__col--brand">
          <Link to="/" className="footer__logo">
            <svg width="36" height="26" viewBox="0 0 36 26" fill="none">
              <path d="M3 17H33M5 17L7.5 11C8.5 8.5 10.5 7 13.5 7H22.5C25.5 7 27.5 8.5 28.5 11L31 17" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx="10" cy="19.5" r="2.8" stroke="white" strokeWidth="1.8"/>
              <circle cx="26" cy="19.5" r="2.8" stroke="white" strokeWidth="1.8"/>
            </svg>
            <div className="footer__logo-text">
              <span className="footer__logo-title">TUNISIA</span>
              <span className="footer__logo-sub">CAR RENTAL</span>
            </div>
          </Link>
          <p className="footer__brand-desc">
            Votre partenaire de confiance pour la location de voitures en Tunisie.
          </p>
          <div className="footer__socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="Facebook"><FiFacebook size={16} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="Instagram"><FiInstagram size={16} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="Twitter"><FiTwitter size={16} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="LinkedIn"><FiLinkedin size={16} /></a>
          </div>
        </div>

        {/* Liens utiles */}
        <div className="footer__col">
          <h4 className="footer__col-title">Liens utiles</h4>
          <ul className="footer__links">
            <li><Link to="/" className="footer__link">Accueil</Link></li>
            <li><Link to="/voitures" className="footer__link">Voitures</Link></li>
            <li><Link to="/voitures?sortBy=pricePerDay&sortOrder=asc" className="footer__link">Offres spéciales</Link></li>
            <li><Link to="/voitures" className="footer__link">Toutes les catégories</Link></li>
          </ul>
        </div>

        {/* Informations */}
        <div className="footer__col">
          <h4 className="footer__col-title">Informations</h4>
          <ul className="footer__links">
            {['Conditions générales', 'Politique de confidentialité', 'FAQ', 'Guide de location'].map(l => (
              <li key={l}><span className="footer__link footer__link--text">{l}</span></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4 className="footer__col-title">Contact</h4>
          <ul className="footer__contact-list">
            <li className="footer__contact-item">
              <FiPhone size={13} />
              <a href="tel:+21625123456" className="footer__link">+216 25 123 456</a>
            </li>
            <li className="footer__contact-item">
              <FiMail size={13} />
              <a href="mailto:contact@tunisia-carrental.tn" className="footer__link">contact@tunisia-carrental.tn</a>
            </li>
            <li className="footer__contact-item">
              <FiMapPin size={13} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span className="footer__address">Aéroport de Tunis-Carthage<br />Tunis 1080, Tunisie</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer__col">
          <h4 className="footer__col-title">Newsletter</h4>
          <p className="footer__newsletter-desc">Recevez nos offres et actualités</p>
          {sent ? (
            <p style={{ color: '#4ade80', fontSize: 13, marginTop: 8 }}>✓ Merci, vous êtes abonné !</p>
          ) : (
            <form className="footer__newsletter" onSubmit={handleNewsletter}>
              <input
                type="email"
                className="footer__newsletter-input"
                placeholder="Votre email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="footer__newsletter-btn" aria-label="S'abonner">
                <FiSend size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copyright">© {YEAR} Tunisia Car Rental. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
