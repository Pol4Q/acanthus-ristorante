import { AcanthusLogo } from '../AcanthusLogo/AcanthusLogo';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <AcanthusLogo />
          <p>
            Cozinha italiana clássica inspirada na harmonia e na perenidade das formas
            greco-romanas.
          </p>
        </div>

        <div className="footer__col">
          <h4>Navegação</h4>
          <ul>
            <li>
              <a href="#topo">Início</a>
            </li>
            <li>
              <a href="#historia">A História</a>
            </li>
            <li>
              <a href="#ementa">Ementa</a>
            </li>
            <li>
              <a href="#reservas">Reservas</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Casa &amp; Horários</h4>
          <p>Alameda Clássica, 198 — Centro Histórico</p>
          <p>Terça a domingo: 12h–15h e 19h–23h</p>
          <p>Segunda-feira: Fechado para preparo</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {currentYear} Acanthus Ristorante Classico. Projeto de portfólio de Guilherme Paulichen.</span>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}