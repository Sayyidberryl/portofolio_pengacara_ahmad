import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { navLinks, firmInfo } from "../utils/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="container">
          <div className="header-inner">
            <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
              <div className="nav-logo-icon">AW</div>
              <div className="nav-logo-text">
                <span className="nav-logo-name">Ahmad Wandi</span>
                <span className="nav-logo-sub">& Associates</span>
              </div>
            </Link>

            <nav>
              <div className={`nav-links${menuOpen ? " open" : ""}`}>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `nav-link${isActive ? " active" : ""}${link.label === "Kontak" ? " nav-cta" : ""}`
                    }
                    onClick={() => setMenuOpen(false)}
                    end={link.path === "/"}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </nav>

            <button
              className={`hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`nav-overlay${menuOpen ? " show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}
