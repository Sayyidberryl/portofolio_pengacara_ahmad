import Card from "../components/Card";
import CTAButton from "../components/CTAButton";
import { testimonials, stats } from "../utils/data";

export default function Testimonials() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Testimoni Klien</h1>
          <p>Kepercayaan dan kepuasan klien adalah ukuran keberhasilan kami yang sesungguhnya.</p>
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <span className="breadcrumb-sep">›</span>
            <span>Testimoni</span>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Kata Mereka tentang Kami</h2>
            <p>Lebih dari 500 klien telah mempercayakan permasalahan hukum mereka kepada kami.</p>
          </div>
          <div className="grid-3">
            {testimonials.map((t) => (
              <Card key={t.id}>
                <div className="testimonial-card">
                  <div className="testimonial-stars">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                  <div className="testimonial-quote">"</div>
                  <p className="testimonial-text">{t.quote}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.avatar}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role} — {t.company}</div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Pencapaian Kami</h2>
            <p>Angka-angka yang mencerminkan dedikasi dan komitmen kami.</p>
          </div>
          <div className="stats-grid">
            {stats.map((s) => (
              <div key={s.label} className="stat-item">
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Klien & Mitra Kami</h2>
            <p>Dipercaya oleh individu, UKM, dan perusahaan multinasional dari berbagai sektor.</p>
          </div>
          <div className="grid-4">
            {[
              { name: "PT. Maju Bersama", type: "Konstruksi", icon: "🏗️" },
              { name: "PT. Tech Nusantara", type: "Teknologi", icon: "💻" },
              { name: "PT. Nusantara Investama", type: "Investasi", icon: "📈" },
              { name: "PT. Digital Maju", type: "Startup", icon: "🚀" },
            ].map((client) => (
              <Card key={client.name}>
                <div style={{ padding: "24px", textAlign: "center" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>{client.icon}</div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.92rem", marginBottom: 4 }}>{client.name}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{client.type}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Bergabung bersama Klien Puas Kami</h2>
          <p>Hubungi kami sekarang dan rasakan layanan hukum profesional yang berbeda.</p>
          <div className="cta-buttons">
            <CTAButton label="Konsultasi Gratis" to="/contact" variant="white" size="lg" icon="📞" />
          </div>
        </div>
      </section>
    </>
  );
}
