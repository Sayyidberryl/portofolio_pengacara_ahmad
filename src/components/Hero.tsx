import CTAButton from "./CTAButton";
import { firmInfo, stats } from "../utils/data";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-content animate-fadeup">
            <div className="hero-label">⚖️ FIRMA HUKUM PROFESIONAL</div>
            <h1>
              Membela Hak Anda dengan{" "}
              <span>Integritas</span> dan Pengalaman
            </h1>
            <p style={{ color: "rgba(255,255,255,0.84)", fontSize: "1.1rem", marginBottom: 32, maxWidth: 540 }}>
              {firmInfo.subTagline}
            </p>
            <div className="hero-buttons">
              <CTAButton label="Konsultasi Sekarang" to="/contact" variant="white" size="lg" icon="📞" />
              <CTAButton label="Lihat Layanan" to="/services" variant="outline-white" size="lg" />
            </div>
            <div className="hero-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="hero-stat-value">{s.value}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="hero-img-placeholder">
              <span className="icon-big">⚖️</span>
              <span>Ahmad Wandi, S.H., M.H.</span>
            </div>
            <div className="hero-badge">
              <div className="hero-badge-icon">🏆</div>
              <div>
                <div className="hero-badge-value">10+</div>
                <div className="hero-badge-label">Penghargaan</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
