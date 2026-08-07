import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero__bg">
        <img src="/hero_background.png" alt="Voitures de luxe en Tunisie" className="hero__bg-img" />
        <div className="hero__overlay" />
      </div>
      <div className="hero__content container">
        <h1 className="hero__title">
          Louez la voiture <span>parfaite</span><br />
          en Tunisie
        </h1>
        <p className="hero__subtitle">
          Des voitures de qualité, un service premium<br />
          et des tarifs compétitifs pour tous vos trajets.
        </p>
      </div>
    </section>
  )
}
