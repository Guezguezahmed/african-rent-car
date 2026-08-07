import './PromoBanner.css'

export default function PromoBanner() {
  return (
    <section className="promo" id="offres">
      <div className="container">
        <div className="promo__card">
          <div className="promo__left">
            <h2 className="promo__title">
              Découvrez la Tunisie<br />
              en toute liberté
            </h2>
            <p className="promo__desc">
              Profitez de nos offres spéciales<br />
              et partez à l'aventure.
            </p>
            <a href="#" className="promo__btn">Voir les offres</a>
          </div>
          <div className="promo__right">
            <img
              src="/promo_car.png"
              alt="SUV sur une route côtière en Tunisie"
              className="promo__img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
