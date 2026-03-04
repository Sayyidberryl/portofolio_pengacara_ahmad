import Card from "../components/Card";
import CTAButton from "../components/CTAButton";
import { services } from "../utils/data";

export default function Services() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Layanan Hukum</h1>
          <p>Solusi hukum komprehensif untuk setiap kebutuhan legal Anda dan bisnis Anda.</p>
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <span className="breadcrumb-sep">›</span>
            <span>Layanan</span>
          </div>
        </div>
      </div>

      {/* Services Cards */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Practice Areas</h2>
            <p>Kami memiliki keahlian mendalam dalam tiga bidang hukum utama untuk melindungi hak dan kepentingan Anda.</p>
          </div>
          <div className="grid-3">
            {services.map((s) => (
              <Card key={s.id}>
                <div className="service-card">
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.fullDesc}</p>
                  <div className="service-points">
                    {s.points.map((point, i) => (
                      <div key={i} className="service-point">{point}</div>
                    ))}
                  </div>
                  <CTAButton label="Konsultasi Gratis" to="/contact" variant="primary" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Bagaimana Kami Bekerja</h2>
            <p>Proses penanganan kasus yang terstruktur, transparan, dan berorientasi pada hasil terbaik untuk klien.</p>
          </div>
          <div className="grid-4">
            {[
              { step: "01", icon: "📞", title: "Konsultasi Awal", desc: "Konsultasi gratis untuk memahami permasalahan hukum Anda secara menyeluruh." },
              { step: "02", icon: "🔍", title: "Analisis Kasus", desc: "Tim kami menganalisis aspek hukum dan menyusun strategi penanganan terbaik." },
              { step: "03", icon: "📋", title: "Penanganan", desc: "Eksekusi strategi hukum dengan komunikasi rutin dan update perkembangan kasus." },
              { step: "04", icon: "✅", title: "Penyelesaian", desc: "Mencapai hasil terbaik bagi klien dan memastikan kepuasan atas penyelesaian kasus." },
            ].map((p) => (
              <Card key={p.step}>
                <div style={{ padding: "28px 24px", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", fontWeight: 800, color: "rgba(183,28,28,0.12)", lineHeight: 1, marginBottom: 8 }}>{p.step}</div>
                  <div style={{ fontSize: "2rem", marginBottom: 12 }}>{p.icon}</div>
                  <h4 style={{ marginBottom: 10 }}>{p.title}</h4>
                  <p style={{ fontSize: "0.9rem" }}>{p.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Butuh Konsultasi Hukum?</h2>
          <p>Konsultasi pertama gratis. Ceritakan permasalahan Anda, kami siap membantu.</p>
          <div className="cta-buttons">
            <CTAButton label="Konsultasi Sekarang" to="/contact" variant="white" size="lg" icon="📞" />
          </div>
        </div>
      </section>
    </>
  );
}
