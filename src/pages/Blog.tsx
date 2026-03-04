import Card from "../components/Card";
import CTAButton from "../components/CTAButton";
import { blogPosts } from "../utils/data";

export default function Blog() {
  const icons: Record<string, string> = {
    "Hukum Perdata": "📜",
    "Hukum Pidana": "🔒",
    "Hukum Korporasi": "🏢",
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Blog & Artikel Hukum</h1>
          <p>Edukasi hukum untuk membantu Anda memahami hak dan kewajiban sebagai warga negara.</p>
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <span style={{ opacity: 0.5 }}>›</span>
            <span>Blog</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Artikel Terbaru</h2>
            <p>Wawasan hukum praktis yang dapat membantu Anda dalam kehidupan sehari-hari dan dunia bisnis.</p>
          </div>

          {/* Featured Article - responsive two-column */}
          <div style={{ marginBottom: 48 }}>
            <Card>
              <div style={{
                display: "grid",
                gridTemplateColumns: "clamp(120px, 28%, 300px) 1fr",
                minHeight: 240
              }}>
                <div style={{
                  background: "linear-gradient(135deg, var(--primary-ghost), rgba(183,28,28,0.18))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3.5rem",
                  padding: "32px 24px"
                }}>
                  {icons[blogPosts[0].category] ?? "📰"}
                </div>
                <div style={{ padding: "32px 36px" }}>
                  <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
                    <span className="badge badge-primary">{blogPosts[0].category}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>🗓️ {blogPosts[0].date}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>⏱️ {blogPosts[0].readTime}</span>
                  </div>
                  <h2 style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", marginBottom: 12, lineHeight: 1.4 }}>
                    {blogPosts[0].title}
                  </h2>
                  <p style={{ marginBottom: 20, fontSize: "0.92rem" }}>{blogPosts[0].excerpt}</p>
                  <span className="badge badge-primary" style={{ fontSize: "0.85rem", padding: "7px 18px", cursor: "pointer" }}>
                    Baca Artikel →
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Article Grid */}
          <div className="grid-3">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="blog-card">
                <div className="blog-card-img">{icons[post.category] ?? "📰"}</div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="badge badge-primary">{post.category}</span>
                    <span className="blog-meta-item">🗓️ {post.date}</span>
                    <span className="blog-meta-item">⏱️ {post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="blog-read-more">Baca Selengkapnya →</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Article Content Preview */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Artikel Unggulan</h2>
            <p style={{ maxWidth: 540, margin: "0 auto" }}>
              {blogPosts[0].title}
            </p>
          </div>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <Card>
              <div style={{ padding: "clamp(24px, 5vw, 48px)" }}>
                {blogPosts[0].content.split("\n\n").map((para, i) => (
                  <p key={i} style={{ marginBottom: 18, fontSize: "0.97rem", lineHeight: 1.85, color: "var(--text-dark)", whiteSpace: "pre-line" }}>
                    {para}
                  </p>
                ))}
                <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--border)", display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {blogPosts[0].tags.map((tag) => (
                    <span key={tag} className="portfolio-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Punya Pertanyaan Hukum?</h2>
          <p>Konsultasikan langsung dengan tim ahli kami.</p>
          <div className="cta-buttons">
            <CTAButton label="Konsultasi Sekarang" to="/contact" variant="white" size="lg" icon="📞" />
          </div>
        </div>
      </section>
    </>
  );
}
