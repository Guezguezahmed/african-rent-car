import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import { reservationsService } from '../../services/vehiclesService'
import Navbar from '../../components/Navbar/Navbar'
import AdminStrip from '../../components/AdminStrip/AdminStrip'
import Footer from '../../components/Footer/Footer'
import './Historique.css'

/* ── Helpers ─────────────────────────────────────────── */
const fmt = (d) =>
  d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

const fmtMoney = (n) =>
  Number(n || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TND'

const STATUS_LABEL = {
  pending:   'En attente',
  confirmed: 'Confirmée',
  completed: 'Terminée',
  cancelled: 'Annulée',
}

const FILTERS = [
  { key: 'all',       label: 'Toutes' },
  { key: 'pending',   label: 'En attente' },
  { key: 'confirmed', label: 'Confirmées' },
  { key: 'completed', label: 'Terminées' },
  { key: 'cancelled', label: 'Annulées' },
]

/* ── KPI card ────────────────────────────────────────── */
function KpiCard({ icon, value, label, variant }) {
  return (
    <div className={`hist-kpi hist-kpi--${variant}`}>
      <div className="hist-kpi__icon">{icon}</div>
      <div className="hist-kpi__value">{value}</div>
      <div className="hist-kpi__label">{label}</div>
    </div>
  )
}

/* ── Single reservation card ─────────────────────────── */
function ReservationCard({ r }) {
  const totalTTC      = Number(r.totalTTC || 0)
  const amountPaid    = Number(r.amountPaid || 0)
  const remaining     = Number(r.remainingBalance || 0)
  const paidPct       = totalTTC > 0 ? Math.min(100, (amountPaid / totalTTC) * 100) : 0
  const isFullyPaid   = remaining <= 0
  const totalDays     = r.totalDays || 0
  const pricePerDay   = Number(r.pricePerDay || 0)

  return (
    <div className={`hist-card hist-card--${r.status}`}>
      {/* Header: car image + name + badge */}
      <div className="hist-card__header">
        <div className="hist-card__car-img">
          {r.vehicle?.images?.[0]
            ? <img src={r.vehicle.images[0]} alt={r.vehicle.name} />
            : <span className="hist-card__car-emoji">🚗</span>
          }
        </div>

        <div className="hist-card__info">
          <div className="hist-card__car-name">{r.vehicle?.name || 'Véhicule inconnu'}</div>
          
          {/* Prominent Reservation Code for client pickup verification */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0 8px 0', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, color: '#ffffff', textTransform: 'uppercase', fontWeight: 700 }}>Code Réservation :</span>
            <span style={{
              fontSize: 13,
              fontWeight: 800,
              color: '#d4a017',
              background: 'rgba(212, 160, 23, 0.2)',
              border: '1px solid rgba(212, 160, 23, 0.5)',
              borderRadius: 6,
              padding: '2px 8px',
              letterSpacing: '0.8px',
              fontFamily: 'monospace',
              boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
            }}>
              #TCR-{r._id?.slice(-6).toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(`#TCR-${r._id?.slice(-6).toUpperCase()}`)
                alert('Code de réservation copié !')
              }}
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', borderRadius: 4, padding: '2px 8px', cursor: 'pointer', fontSize: 11, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}
              title="Copier le code"
            >
              📋 Copier
            </button>
          </div>

          <div className="hist-card__dates">
            <span>{fmt(r.pickupDate)}</span>
            <span className="hist-card__dates-sep">→</span>
            <span>{fmt(r.dropoffDate)}</span>
            <span style={{ color: 'var(--white-30)', fontSize: 11 }}>({totalDays}j)</span>
          </div>
        </div>

        <span className={`hist-badge hist-badge--${r.status}`}>
          {STATUS_LABEL[r.status] || r.status}
        </span>
      </div>

      {/* Body: billing + payment */}
      <div className="hist-card__body">

        {/* Billing breakdown */}
        <div className="hist-card__billing">
          <div className="hist-billing-row">
            <span className="hist-billing-row__label">Tarif / jour</span>
            <span className="hist-billing-row__value">{fmtMoney(pricePerDay)}</span>
          </div>
          <div className="hist-billing-row">
            <span className="hist-billing-row__label">Durée</span>
            <span className="hist-billing-row__value">{totalDays} jour{totalDays > 1 ? 's' : ''}</span>
          </div>
          {r.depositAmount > 0 && (
            <div className="hist-billing-row">
              <span className="hist-billing-row__label">Caution/Dépôt</span>
              <span className="hist-billing-row__value">{fmtMoney(r.depositAmount)}</span>
            </div>
          )}
          <div className="hist-billing-row hist-billing-row--total">
            <span className="hist-billing-row__label">Total TTC</span>
            <span className="hist-billing-row__value">{fmtMoney(totalTTC)}</span>
          </div>
        </div>

        {/* Payment status */}
        <div className="hist-card__payment">
          <div className="hist-payment-title">État du paiement</div>

          {/* Progress bar */}
          <div className="hist-payment-bar">
            <div
              className={`hist-payment-bar__fill hist-payment-bar__fill--${isFullyPaid ? 'full' : 'partial'}`}
              style={{ width: `${paidPct}%` }}
            />
          </div>

          <div className="hist-payment-amounts">
            <span className="hist-payment-amounts__paid">✓ {fmtMoney(amountPaid)} payé</span>
            {!isFullyPaid && (
              <span className="hist-payment-amounts__due">! {fmtMoney(remaining)} restant</span>
            )}
          </div>

          {isFullyPaid ? (
            <span className="hist-balance-pill hist-balance-pill--paid">
              ✓ Soldé — Aucun montant dû
            </span>
          ) : (
            <span className="hist-balance-pill hist-balance-pill--partial">
              ⚠ Solde impayé : {fmtMoney(remaining)}
            </span>
          )}

          {/* Pickup info */}
          {r.pickupLocation && (
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--white-30)' }}>
              📍 {r.pickupLocation}
              {r.dropoffLocation && r.dropoffLocation !== r.pickupLocation && (
                <> → {r.dropoffLocation}</>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════ */
export default function Historique() {
  const { user, openAuthModal } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')
  const [cancellingId, setCancellingId] = useState(null)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    reservationsService
      .getAll()
      .then(data => setReservations(Array.isArray(data) ? data : []))
      .catch(err => setError(err.message || 'Erreur lors du chargement de l’historique'))
      .finally(() => setLoading(false))
  }, [user])

  const handleCancel = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) return
    setCancellingId(id)
    try {
      await reservationsService.cancel(id)
      setReservations(prev =>
        prev.map(r => (r._id === id ? { ...r, status: 'cancelled' } : r))
      )
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Erreur lors de l’annulation')
    } finally {
      setCancellingId(null)
    }
  }

  /* ── Computed KPIs ──────────────────────────────────── */
  const active     = reservations.filter(r => ['pending','confirmed'].includes(r.status))
  const completed  = reservations.filter(r => r.status === 'completed')
  const totalSpent = reservations
    .filter(r => r.status !== 'cancelled')
    .reduce((s, r) => s + Number(r.amountPaid || 0), 0)
  const totalDue   = reservations
    .filter(r => !['cancelled','completed'].includes(r.status))
    .reduce((s, r) => s + Number(r.remainingBalance || 0), 0)

  /* ── Filtered list ──────────────────────────────────── */
  const visible = filter === 'all'
    ? reservations
    : reservations.filter(r => r.status === filter)

  // Sort: most recent first
  const sorted = [...visible].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )

  /* ── Guard: must be logged in ───────────────────────── */
  if (!user) {
    return (
      <>
        <AdminStrip />
        <Navbar />
        <div className="hist-page">
          <div className="hist-empty" style={{ marginTop: 120 }}>
            <div className="hist-empty__icon">🔒</div>
            <h2 className="hist-empty__title">{t('historique.loginRequired', 'Connexion requise')}</h2>
            <p className="hist-empty__text">
              {t('historique.loginMsg', 'Connectez-vous pour accéder à votre historique de réservations.')}
            </p>
            <button
              className="hist-empty__cta"
              onClick={() => openAuthModal('login')}
            >
              {t('nav.login', 'Se connecter')}
            </button>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <AdminStrip />
      <Navbar />

      <div className="hist-page">
        {/* ── Hero header ─────────────────────────────── */}
        <div className="hist-hero">
          <div className="hist-hero__inner">
            <div>
              <h1 className="hist-hero__title">Mon Historique</h1>
              <p className="hist-hero__sub">
                Bonjour <strong>{user.firstName} {user.lastName}</strong> — voici toutes vos locations
              </p>
            </div>
            <Link to="/voitures" className="hist-empty__cta" style={{ fontSize: 13, padding: '10px 20px' }}>
              🚗 Louer une voiture
            </Link>
          </div>
        </div>

        {/* ── KPI summary ─────────────────────────────── */}
        {!loading && (
          <div className="hist-kpis">
            <KpiCard
              icon="📋"
              value={reservations.length}
              label="Réservations totales"
              variant="gold"
            />
            <KpiCard
              icon="🚗"
              value={active.length}
              label="En cours / actives"
              variant="blue"
            />
            <KpiCard
              icon="💰"
              value={fmtMoney(totalSpent)}
              label="Total dépensé"
              variant="green"
            />
            <KpiCard
              icon="⚠"
              value={totalDue > 0 ? fmtMoney(totalDue) : '—'}
              label={totalDue > 0 ? 'Solde restant dû' : 'Tout est soldé'}
              variant={totalDue > 0 ? 'red' : 'green'}
            />
          </div>
        )}

        {/* ── Filter pills ─────────────────────────────── */}
        {!loading && reservations.length > 0 && (
          <div className="hist-filters">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`hist-filter-btn ${filter === f.key ? 'hist-filter-btn--active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
            <span className="hist-filters__count">
              {sorted.length} résultat{sorted.length !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {/* ── Loading skeleton ─────────────────────────── */}
        {loading && (
          <div className="hist-skeleton">
            {[1, 2, 3].map(i => <div key={i} className="hist-skeleton__card" />)}
          </div>
        )}

        {/* ── Empty state ──────────────────────────────── */}
        {!loading && reservations.length === 0 && (
          <div className="hist-empty">
            <div className="hist-empty__icon">🗂️</div>
            <h2 className="hist-empty__title">Aucune réservation</h2>
            <p className="hist-empty__text">
              Vous n'avez pas encore effectué de réservation. Parcourez notre flotte et planifiez votre prochaine aventure !
            </p>
            <Link to="/voitures" className="hist-empty__cta">
              🚗 Voir nos voitures
            </Link>
          </div>
        )}

        {/* ── No results for current filter ────────────── */}
        {!loading && reservations.length > 0 && sorted.length === 0 && (
          <div className="hist-empty" style={{ marginTop: 40 }}>
            <div className="hist-empty__icon">🔍</div>
            <h2 className="hist-empty__title">Aucun résultat</h2>
            <p className="hist-empty__text">
              Aucune réservation avec ce statut.
            </p>
            <button
              className="hist-empty__cta"
              onClick={() => setFilter('all')}
            >
              Voir toutes
            </button>
          </div>
        )}

        {/* ── Reservations list ────────────────────────── */}
        {!loading && sorted.length > 0 && (
          <div className="hist-list">
            {sorted.map(r => (
              <ReservationCard key={r._id} r={r} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}
