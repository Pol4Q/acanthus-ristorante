import './Hero.css';

export function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="container hero__inner">
        <p className="hero__eyebrow">Tradição Italiana &amp; Elegância Clássica</p>
        <h1 className="hero__title">A arte da mesa clássica, servida com alma italiana.</h1>
        <p className="hero__description">
          Inspirado na harmonia das formas greco-romanas e na autenticidade das receitas
          tradicionais da Itália, o Acanthus reúne massas artesanais, ingredientes selecionados
          e um ambiente pensado para celebrar cada encontro.
        </p>

        <div className="hero__actions">
          <a href="#ementa" className="btn btn--primary">
            Ver ementa
          </a>
          <a href="#reservas" className="btn btn--secondary">
            Reservar mesa
          </a>
        </div>
      </div>
    </section>
  );
}