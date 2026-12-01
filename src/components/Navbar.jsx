import { useEffect, useState } from 'react';
import { site } from '../data/content.js';
import { LogoMark, MenuIcon, ArrowRightIcon, CloseIcon } from './Icons.jsx';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'events', label: 'Events' },
  { id: 'about', label: 'About' },
];

export default function Navbar({ activeId, onNavigate, onRegister }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const register = () => {
    setMenuOpen(false);
    onRegister();
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="navbar__inner">
        <a
          className="navbar__brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            go('home');
          }}
        >
          <LogoMark className="navbar__logo" />
          <span className="navbar__brand-text">
            <span className="navbar__brand-word">Technoholic</span>{' '}
            <span className="navbar__brand-edition">6.0</span>
          </span>
        </a>

        <ul className="navbar__links">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__link${activeId === link.id ? ' is-active' : ''}`}
                aria-current={activeId === link.id ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  go(link.id);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button type="button" className="btn btn--outline navbar__cta" onClick={register}>
            Register Now <ArrowRightIcon width="18" height="18" />
          </button>

          <button
            type="button"
            className="icon-btn navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="visually-hidden">
              {menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            </span>
            {menuOpen ? (
              <CloseIcon width="22" height="22" />
            ) : (
              <MenuIcon width="22" height="22" />
            )}
          </button>
        </div>
      </div>

      <div className={`navbar__drawer${menuOpen ? ' is-open' : ''}`} id="mobile-menu" hidden={!menuOpen}>
        <ul>
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={activeId === link.id ? 'is-active' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  go(link.id);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn--lime navbar__drawer-cta" onClick={register}>
          Register Now <ArrowRightIcon width="18" height="18" />
        </button>
      </div>
    </nav>
  );
}
