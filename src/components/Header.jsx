
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isRestora = location.pathname === "/restora";

  const links = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/#products" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;

    const hash = location.hash;

    const frame = window.requestAnimationFrame(() => {
      const element = document.getElementById(hash.slice(1));

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const handleNavigation = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location.pathname === "/" && href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      navigate(href);
      return;
    }

    navigate(href);
  };

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/revolra-logo.png"
            alt="EVOLRA"
            className="brand-logo"
          />
          <span>REVOLRA</span>
          <span className="brand-period">.</span>
        </Link>

        <nav className={`header-nav ${menuOpen ? "nav-open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={
                isRestora && link.label === "Products" ? "active" : ""
              }
              onClick={(event) =>
                handleNavigation(event, link.href)
              }
            >
              {link.label}
            </a>
          ))}

          <a
            href="/#contact"
            className="header-cta"
            onClick={(event) =>
              handleNavigation(event, "/#contact")
            }
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
