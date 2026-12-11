import { useEffect, useState } from 'react';
import { AcanthusLogo } from '../AcanthusLogo/AcanthusLogo';
import './Navbar.css';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('topo');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const socialLinks = (
    <>
      <a href="#instagram" aria-label="Instagram" title="Instagram" onClick={closeMenu}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      </a>

      <a href="#youtube" aria-label="YouTube" title="YouTube" onClick={closeMenu}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23 6.186a3.016 3.016 0 0 0-2.122-2.136C19.005 3.545 11.5 3.545 11.5 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .002 6.186C-.498 8.07-.498 12-.498 12s0 3.93.5 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C23.5 15.93 23.5 12 23.5 12s0-3.93-.5-5.814zM9.045 15.568V8.432L15.318 12l-6.273 3.568z" />
        </svg>
      </a>

      <a href="#reservas" aria-label="WhatsApp" title="WhatsApp" onClick={closeMenu}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </a>
    </>
  );

  return (
    <header
      className={`navbar ${isScrolled ? 'navbar--scrolled' : 'navbar--transparent'} ${
        menuOpen ? 'navbar--menu-open' : ''
      }`}
    >
      <div className="container navbar__inner">
        <button
          type="button"
          className="navbar__burger"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={menuOpen}
          aria-controls="navbar-main-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="navbar__left">
          <a href="#topo" className="navbar__brand" aria-label="Acanthus - Início" onClick={closeMenu}>
            <AcanthusLogo variant={isScrolled ? 'dark' : 'light'} />
          </a>

          <div className="navbar__socials navbar__socials--desktop" aria-label="Redes sociais">
            {socialLinks}
          </div>
        </div>

        <nav
          id="navbar-main-nav"
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Navegação principal"
        >
          <ul className="navbar__links">
            <li>
              <a href="#historia" onClick={closeMenu}>
                A História
              </a>
            </li>
            <li>
              <a href="#ementa" onClick={closeMenu}>
                Ementa
              </a>
            </li>
            <li>
              <a href="#reservas" className="navbar__cta" onClick={closeMenu}>
                Reservas
              </a>
            </li>
          </ul>

          <div className="navbar__socials navbar__socials--mobile" aria-label="Redes sociais">
            {socialLinks}
          </div>
        </nav>
      </div>
    </header>
  );
}