import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/LogoSite.png';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true },
  { to: '/download', label: 'Download' },
  { to: '/contato', label: 'Contato' },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.headerContent}>
        <Link to="/" className={styles.logoLink} onClick={closeMobileMenu}>
          <img
            src={logo}
            alt="JOLP Studio - Logo da empresa de desenvolvimento de jogos"
            className={styles.logo}
            loading="eager"
            decoding="async"
          />
          <span className={styles.logoText}>JOLP-STUDIO</span>
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          <button
            type="button"
            className={`${styles.menuToggle} ${mobileMenuOpen ? styles.menuToggleActive : ''}`}
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="site-nav-list"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <ul
            id="site-nav-list"
            className={`${styles.navList} ${mobileMenuOpen ? styles.navListOpen : ''}`}
          >
            {NAV_ITEMS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={styles.navLink}
                  onClick={closeMobileMenu}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {mobileMenuOpen && (
          <div
            className={styles.overlay}
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
        )}
      </div>
    </header>
  );
}

export default Header;
