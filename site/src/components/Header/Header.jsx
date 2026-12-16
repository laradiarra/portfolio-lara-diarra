import { useState } from 'react';
import logoBaoba from '../../assets/brand/horizontal/baoba-negativa.svg';
import simboloBaoba from '../../assets/brand/simbolo/baoba-negativa.svg';
import { NAV_LINKS } from '../../data/navigation';
import './Header.css';

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <a
          className="site-header__brand"
          href="#inicio"
          aria-label="Baobá Inteligência — início"
          onClick={fecharMenu}
        >
          <picture>
            <source media="(max-width: 760px)" srcSet={simboloBaoba} />
            <img
              className="site-header__logo"
              src={logoBaoba}
              alt="Baobá Inteligência"
            />
          </picture>
        </a>

        <button
          className={`site-header__menu-toggle ${menuAberto ? 'is-open' : ''}`}
          type="button"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="site-navigation"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`site-header__nav ${menuAberto ? 'is-open' : ''}`}
          id="site-navigation"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={fecharMenu}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;