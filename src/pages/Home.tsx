import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import CTAButton from "../components/CTAButton";
import Card from "../components/Card";
import { services, stats, testimonials } from "../utils/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Stats */}
      <section className="section" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="container">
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

      {/* Services Preview */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Layanan Hukum Kami</h2>
            <p>
              Kami menyediakan layanan hukum komprehensif untuk melindungi hak dan kepentingan Anda
              dalam berbagai aspek hukum.
            </p>
          </div>
          <div className="grid-3">
            {services.map((s) => (
              <Card key={s.id}>
                <div className="service-card">
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.shortDesc}</p>
                  <Link to="/services" className="btn btn-outline" style={{ marginTop: "auto" }}>
                    Selengkapnya →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: 64 }}>
            <div>
              <div className="badge badge-primary" style={{ marginBottom: 16 }}>MENGAPA MEMILIH KAMI</div>
              <h2 style={{ marginBottom: 16 }}>Pengacara Terpercaya untuk Setiap Kebutuhan Hukum Anda</h2>
              <div className="divider" />
              <p style={{ marginBottom: 28 }}>
                Dengan pengalaman lebih dari 15 tahun, Ahmad Wandi & Associates telah menjadi mitra
                hukum terpercaya bagi ratusan individu dan perusahaan di seluruh Indonesia.
              </p>
              {[
                { icon: "✅", label: "Konsultasi Transparan", desc: "Kami menjelaskan setiap proses hukum dengan bahasa yang mudah dipahami." },
                { icon: "⚡", label: "Penanganan Cepat", desc: "Respons konsultasi dalam 24 jam dan penanganan kasus yang efisien." },
                { icon: "🔐", label: "Kerahasiaan Klien", desc: "Seluruh informasi klien dijaga kerahasiaannya sesuai etika profesi." },
                { icon: "🏆", label: "Rekam Jejak Terbukti", desc: "100+ kasus berhasil dengan tingkat kepuasan klien yang tinggi." },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                  <div style={{ fontSize: "1.4rem", flexShrink: 0, marginTop: 2 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, marginBottom: 4 }}>{item.label}</div>
                    <p style={{ fontSize: "0.92rem", margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
              <CTAButton label="Tentang Kami" to="/about" variant="primary" />
            </div>
            <div style={{ background: "var(--primary-ghost)", borderRadius: "var(--radius-lg)", padding: 48, textAlign: "center", minHeight: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, border: "2px solid rgba(183,28,28,0.1)" }}>
              <div style={{ fontSize: "5rem" }}>⚖️</div>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.3rem", color: "var(--primary)" }}>Ahmad Wandi, S.H., M.H.</div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>Advokat & Konsultan Hukum Senior</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
                <span className="badge badge-primary">PERADI</span>
                <span className="badge badge-primary">15+ Tahun</span>
                <span className="badge badge-primary">Mediator</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Apa Kata Klien Kami</h2>
            <p>Kepercayaan klien adalah motivasi terbesar kami dalam memberikan layanan terbaik.</p>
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
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <CTAButton label="Lihat Semua Testimoni" to="/testimonials" variant="outline" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Siap Mendapatkan Bantuan Hukum?</h2>
          <p>Konsultasi pertama gratis. Hubungi kami sekarang dan ceritakan permasalahan hukum Anda.</p>
          <div className="cta-buttons">
            <CTAButton label="Konsultasi Sekarang" to="/contact" variant="white" size="lg" icon="📞" />
            <CTAButton label="WhatsApp Kami" href="https://wa.me/6281123456789" variant="outline-white" size="lg" icon="💬" />
          </div>
        </div>
      </section>
    </>
  );
}
