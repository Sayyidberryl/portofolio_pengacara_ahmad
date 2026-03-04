import { useState } from "react";
import Card from "../components/Card";
import CTAButton from "../components/CTAButton";
import { caseStudies, type CaseStudy } from "../utils/data";

type Category = "Semua" | "Perdata" | "Pidana" | "Korporasi";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Category>("Semua");

  const filtered = activeFilter === "Semua"
    ? caseStudies
    : caseStudies.filter((c) => c.category === activeFilter);

  const categories: Category[] = ["Semua", "Perdata", "Pidana", "Korporasi"];
  const icons: Record<string, string> = { Perdata: "📜", Pidana: "🔒", Korporasi: "🏢" };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Portfolio & Case Studies</h1>
          <p>Rekam jejak penanganan kasus kami yang telah memberikan keadilan bagi ratusan klien.</p>
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <span className="breadcrumb-sep">›</span>
            <span>Portfolio</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter */}
          <div className="portfolio-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn${activeFilter === cat ? " active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat !== "Semua" ? `${icons[cat]} ` : ""}{cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid-3">
            {filtered.map((c: CaseStudy) => (
              <Card key={c.id} className="portfolio-card">
                <div className="portfolio-card-img">{icons[c.category] ?? "⚖️"}</div>
                <div className="portfolio-card-body">
                  <div className="portfolio-card-cat">{c.category}</div>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                  <div className="portfolio-meta">
                    <div className="portfolio-meta-item">
                      <span>🗓️</span> {c.duration}
                    </div>
                    <div className="portfolio-meta-item">
                      <span>👤</span> {c.client}
                    </div>
                  </div>
                  <div className="portfolio-result">✅ {c.result}</div>
                  <div className="portfolio-tags">
                    {c.tags.map((tag) => (
                      <span key={tag} className="portfolio-tag">{tag}</span>
                    ))}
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
            <h2>Prestasi Kami dalam Angka</h2>
          </div>
          <div className="grid-4">
            {[
              { val: "100+", label: "Total Kasus Ditangani", icon: "⚖️" },
              { val: "92%", label: "Tingkat Keberhasilan", icon: "📈" },
              { val: "8 Bulan", label: "Rata-rata Penyelesaian", icon: "⏱️" },
              { val: "500+", label: "Klien Puas", icon: "🤝" },
            ].map((s) => (
              <Card key={s.label}>
                <div className="stat-item">
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-value">{s.val}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Percayakan Kasus Anda kepada Kami</h2>
          <p>Setiap kasus mendapat perhatian penuh dan strategi yang terukur.</p>
          <div className="cta-buttons">
            <CTAButton label="Konsultasi Gratis" to="/contact" variant="white" size="lg" icon="📞" />
          </div>
        </div>
      </section>
    </>
  );
}
