import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#contato', label: 'Contato' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <nav className="pf-nav" aria-label="Navegação principal">
      <div className="pf-nav__inner">
        <a href="#hero" className="pf-nav__brand">
          <svg
            width="24"
            height="24"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="60" height="60" rx="12" fill="#12151B" stroke="#242A35" strokeWidth="2.5" />
            <path
              d="M13 44V20L21 31L29 20V44"
              stroke="#F1F3F5"
              strokeWidth="5"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M51 20H37V32H51V44H37"
              stroke="#E5A93C"
              strokeWidth="5"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
          <span>sarpa.dev</span>
        </a>

        <ul className="pf-nav__links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="pf-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="pf-mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <div id="pf-mobile-menu" className={`pf-nav__mobile${menuOpen ? ' is-open' : ''}`}>
        <ul className="pf-nav__mobile-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
