import CTAButton from "../components/CTAButton";
import { lawyerProfile } from "../utils/data";

export default function About() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Tentang Kami</h1>
          <p>Mengenal lebih dekat Ahmad Wandi & Associates, mitra hukum profesional Anda.</p>
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <span className="breadcrumb-sep">›</span>
            <span>Tentang Kami</span>
          </div>
        </div>
      </div>

      {/* Profile */}
      <section className="section">
        <div className="container">
          <div className="about-profile-grid">
            <div>
              <div className="about-avatar">
                <span>👨‍⚖️</span>
              </div>
              {/* Awards */}
              <div style={{ marginTop: 24 }}>
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.88rem", color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 12 }}>
                  Penghargaan
                </div>
                {lawyerProfile.awards.map((award, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: "0.9rem" }}>
                    <span style={{ color: "#ffc107" }}>🏆</span>
                    {award}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="about-title">ADVOKAT & KONSULTAN HUKUM SENIOR</div>
              <h2 style={{ marginBottom: 16 }}>{lawyerProfile.name}</h2>
              <div className="divider" />
              <p className="about-bio">{lawyerProfile.bio}</p>
              <div className="about-philosophy">{lawyerProfile.philosophy}</div>

              {/* Education */}
              <h4 style={{ marginBottom: 12 }}>Pendidikan</h4>
              {lawyerProfile.education.map((edu, i) => (
                <div key={i} className="edu-item">
                  <div className="edu-year">{edu.year}</div>
                  <div>
                    <div className="edu-degree">{edu.degree}</div>
                    <div className="edu-inst">{edu.institution}</div>
                  </div>
                </div>
              ))}

              {/* Certifications */}
              <h4 style={{ marginTop: 24, marginBottom: 12 }}>Sertifikasi & Lisensi</h4>
              <div className="cert-list">
                {lawyerProfile.certifications.map((cert, i) => (
                  <div key={i} className="cert-item">{cert}</div>
                ))}
              </div>

              <div style={{ marginTop: 28 }}>
                <CTAButton label="Konsultasi Sekarang" to="/contact" variant="primary" icon="📞" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Perjalanan Profesional</h2>
            <p>Tonggak penting dalam perjalanan karier Ahmad Wandi & Associates.</p>
          </div>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <div className="timeline-wrap">
              <div className="timeline-line" />
              {lawyerProfile.timeline.map((item, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-event">{item.event}</div>
                  <div className="timeline-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Mulai Konsultasi Hukum Anda</h2>
          <p>Tim kami siap membantu menyelesaikan permasalahan hukum Anda dengan profesional dan transparan.</p>
          <div className="cta-buttons">
            <CTAButton label="Hubungi Kami" to="/contact" variant="white" size="lg" icon="📞" />
            <CTAButton label="Lihat Layanan" to="/services" variant="outline-white" size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
