import { AcanthusLogo } from '../AcanthusLogo/AcanthusLogo';
import './Navbar.css';

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#topo" className="navbar__brand" aria-label="Acanthus - Início">
          <AcanthusLogo />
        </a>

        <nav className="navbar__nav" aria-label="Navegação principal">
          <ul className="navbar__links">
            <li>
              <a href="#historia">A História</a>
            </li>
            <li>
              <a href="#ementa">Ementa</a>
            </li>
            <li>
              <a href="#reservas" className="navbar__cta">
                Reservas
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}