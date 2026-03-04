import { Link } from "react-router-dom";
import { firmInfo, navLinks } from "../utils/data";

export default function Footer() {
  const year = new Date().getFullYear();
  const col2 = navLinks.slice(0, 4);
  const col3 = navLinks.slice(4);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <Link to="/" className="nav-logo footer-logo" style={{ marginBottom: 16, display: "inline-flex" }}>
              <div className="nav-logo-icon">AW</div>
              <div className="nav-logo-text">
                <span className="nav-logo-name">Ahmad Wandi</span>
                <span className="nav-logo-sub">& Associates</span>
              </div>
            </Link>
            <p>
              Firma hukum profesional berpengalaman 15+ tahun dalam hukum perdata,
              pidana, dan korporasi. Kepercayaan Anda adalah amanah kami.
            </p>
            <div className="footer-social">
              <a href={firmInfo.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href={firmInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">ig</a>
              <a href={firmInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            </div>
          </div>

          {/* Navigation col 1 */}
          <div className="footer-col">
            <h4>Halaman</h4>
            <div className="footer-links">
              {col2.map((link) => (
                <Link key={link.path} to={link.path} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation col 2 */}
          <div className="footer-col">
            <h4>Layanan</h4>
            <div className="footer-links">
              {col3.map((link) => (
                <Link key={link.path} to={link.path} className="footer-link">
                  {link.label}
                </Link>
              ))}
              <Link to="/services" className="footer-link">Hukum Perdata</Link>
              <Link to="/services" className="footer-link">Hukum Pidana</Link>
              <Link to="/services" className="footer-link">Hukum Korporasi</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Kontak</h4>
            <div className="footer-contact-item">
              <span className="icon">📍</span>
              <span>{firmInfo.address}</span>
            </div>
            <div className="footer-contact-item">
              <span className="icon">📞</span>
              <span>{firmInfo.phone}</span>
            </div>
            <div className="footer-contact-item">
              <span className="icon">✉️</span>
              <a href={`mailto:${firmInfo.email}`} style={{ color: "rgba(255,255,255,0.6)" }}>{firmInfo.email}</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Ahmad Wandi & Associates. Hak cipta dilindungi undang-undang.</p>
          <p>
            <Link to="/" style={{ color: "rgba(255,255,255,0.4)", marginRight: 16 }}>Kebijakan Privasi</Link>
            <Link to="/" style={{ color: "rgba(255,255,255,0.4)" }}>Syarat & Ketentuan</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
