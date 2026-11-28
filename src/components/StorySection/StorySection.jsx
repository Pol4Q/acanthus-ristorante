import { AcanthusLogo } from '../AcanthusLogo/AcanthusLogo';
import './StorySection.css';

export function StorySection() {
  return (
    <section id="historia" className="story">
      <div className="container story__grid">
        <div className="story__content">
          <p className="story__eyebrow">Nossa Origem</p>
          <h2 className="story__title">
            Onde a proporção clássica encontra o calor da cozinha italiana.
          </h2>
          <p className="story__text">
            Na arquitetura greco-romana, a folha de acanto simboliza resistência, renovação
            e o cuidado artesanal esculpido nos capitéis coríntios. Foi com esse mesmo espírito
            que o Acanthus nasceu: unir o rigor das técnicas clássicas à generosidade das
            mesas familiares da Itália.
          </p>
          <p className="story__text">
            Cada massa é aberta diariamente na casa, os molhos respeitam o tempo lento de
            cocção e os ingredientes sazonais guiam nossa cozinha — do azeite prensado a frio
            aos queijos maturados e ervas frescas.
          </p>

          <div className="story__pillars">
            <div className="story__pillar">
              <strong>Massas Frescas</strong>
              <span>Preparadas artesanalmente todas as manhãs</span>
            </div>
            <div className="story__pillar">
              <strong>Receitas de Herança</strong>
              <span>Clássicos italianos sem atalhos industriais</span>
            </div>
          </div>
        </div>

        <aside className="story__card" aria-label="Filosofia da casa">
          <div className="story__emblem">
            <AcanthusLogo showText={false} />
          </div>
          <blockquote className="story__quote">
            “A verdadeira elegância na mesa não está no excesso, mas no respeito ao tempo de
            cada ingrediente.”
          </blockquote>
          <p className="story__signature">— Famiglia Acanthus, desde 1998</p>
        </aside>
      </div>
    </section>
  );
}