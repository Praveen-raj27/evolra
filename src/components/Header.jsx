
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isRestora = location.pathname === '/restora';

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/#products' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">E</span>
          <span>EVOLRA</span>
          <span className="brand-period">.</span>
        </Link>

        <nav className={`header-nav ${menuOpen ? 'nav-open' : ''}`}>
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={
                isRestora && link.label === 'Products'
                  ? 'active'
                  : ''
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/#contact"
            className="header-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={15} />
          </Link>
        </nav>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
