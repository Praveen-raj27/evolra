import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <img src="/revolra-logo.png" alt="REVOLRA" className="brand-logo" />
              <span>REVOLRA</span>
              <span className="brand-period">.</span>
            </Link>

            <p>
              Revolution through technology.
              <br />
              Building what comes next.
            </p>
          </div>

          <div className="footer-links">
            <span>EXPLORE</span>
            <Link to="/">Home</Link>
            <Link to="/#products">Products</Link>
            <Link to="/#about">About us</Link>
            <Link to="/#contact">Contact</Link>
          </div>

          <div className="footer-links">
            <span>OUR PRODUCT</span>
            <Link to="/restora">RESTORA</Link>
            <a href="mailto:hello@evolra.com">
              Get in touch <ArrowUpRight size={13} />
            </a>
          </div>

          <a href="#" className="back-to-top" aria-label="Back to top">
            <ArrowUp size={20} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} REVOLRA. All rights reserved.</span>
          <span>Designed for evolution.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
