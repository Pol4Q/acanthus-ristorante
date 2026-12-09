import './Hero.css';

export function Hero() {
  return (
    <section id="topo" className="hero-video">
      <video
        className="hero-video__media"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src={`${import.meta.env.BASE_URL}videos/acanthus-hero.mp4`}
          type="video/mp4"
        />
      </video>

      <div className="hero-video__overlay" aria-hidden="true" />

      <div className="container hero-video__center">
        <p className="hero-video__est">EST. 1998</p>
        <h1 className="hero-video__title">ACANTHUS</h1>
        <p className="hero-video__kicker">Ristorante Classico</p>
        <p className="hero-video__subtitle">
          Tradição italiana e estética clássica à mesa
        </p>

        <div className="hero-video__actions">
          <a href="#ementa" className="hero-video__btn hero-video__btn--gold">
            Ver ementa
          </a>
          <a href="#reservas" className="hero-video__btn hero-video__btn--ghost">
            Reservar mesa
          </a>
        </div>
      </div>

      {/* Divisor estilizado na base com filete dourado */}
      <svg
        className="hero-video__divider"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 16 Q 720 68 1440 16 L 1440 72 L 0 72 Z"
          fill="var(--bg-surface)"
        />
        <path
          d="M0 16 Q 720 68 1440 16"
          fill="none"
          stroke="var(--gold-primary)"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
      </svg>
    </section>
  );
}