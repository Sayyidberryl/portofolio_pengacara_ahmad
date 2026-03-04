import { useState, useEffect, type FormEvent } from "react";
import { firm, navLinks, stats, services, cases, galleryPhotos, lawyer } from "./utils/data";
import backgroundBanner from "./assets/background_banner.jpg";
import backgroundServices from "./assets/background_services.jpg";
import backgroundKonsultasi from "./assets/background_konsultasi.jpg";
import photoProfile from "./assets/photo_profile.jpeg";
import hapiLogo from "./assets/hapi.png";
import "./styles/App.css";

/* ════════════════════════════════════════════════
   ICONS
════════════════════════════════════════════════ */
const IPhone = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>);
const IWA = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>);
const IMail = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>);
const IPin = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>);
const IClock = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>);
const ICheck = () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>);
const IChevL = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>);
const IChevR = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>);
const IChevUp = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>);
const IScale = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><line x1="12" y1="3" x2="12" y2="21"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>);
const IShield = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>);
const IBriefcase = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><line x1="2" y1="12" x2="22" y2="12"/></svg>);
const ITimer = () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>);
const IMsg = () => (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>);
const IClip = () => (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>);
const IBulb = () => (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>);
const ICal = () => (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>);

const SVC_ICONS = [<IScale />, <IShield />, <IBriefcase />];

/* ════════════════════════════════════════════════
   NAVBAR
════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      {/* ── Top Bar ── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, height: "var(--nav-h)",
        zIndex: 900, display: "flex", alignItems: "center",
        transition: "background .3s, box-shadow .3s, backdrop-filter .3s",
        background: scrolled ? "rgba(10,0,0,.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,.35)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.07)" : "none",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Brand */}
          <a href="#hero" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={hapiLogo} alt="HAPI" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "contain", background: "#fff", padding: 2 }} />
            <div>
              <div style={{ fontFamily: "var(--font-h)", fontWeight: 800, fontSize: ".88rem", color: "#fff", letterSpacing: ".3px" }}>HAPI Law Firm</div>
              <div style={{ fontSize: ".6rem", color: "rgba(255,255,255,.4)", letterSpacing: 1, textTransform: "uppercase" }}>Ahmad Wandi & Associates</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 6 }} className="desk-nav">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} style={{
                padding: "6px 14px", borderRadius: "var(--r-full)",
                fontSize: ".82rem", fontWeight: 600, color: "rgba(255,255,255,.72)",
                transition: "all var(--t)", fontFamily: "var(--font-h)",
              }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = "#fff"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.08)"; }}
                onMouseOut={e  => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.72)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >{l.label}</a>
            ))}
            <a href="#contact" className="btn btn-primary" style={{ marginLeft: 8, padding: "9px 20px", fontSize: ".8rem" }}>Konsultasi</a>
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(o => !o)}
            className="ham-btn"
            aria-label="Menu"
            style={{
              display: "none", flexDirection: "column", gap: 5,
              padding: 10, background: "none", border: "none", cursor: "pointer",
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: "block", width: 22, height: 2,
                background: "#fff", borderRadius: 2,
                transition: "all .25s",
                transform: open
                  ? i === 0 ? "rotate(45deg) translate(5px,5px)"
                  : i === 2 ? "rotate(-45deg) translate(5px,-5px)"
                  : "scaleX(0)"
                  : "none",
                opacity: open && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </header>

      {/* ── Mobile Bottom-Sheet Drawer ── */}
      <>
        {/* Backdrop */}
        <div onClick={close} style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,.55)",
          zIndex: 910, opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "opacity .3s",
          backdropFilter: "blur(3px)",
        }} aria-hidden="true" />

        {/* Sheet */}
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          zIndex: 920,
          background: "#fff",
          borderRadius: "24px 24px 0 0",
          transform: open ? "translateY(0)" : "translateY(100%)",
          transition: "transform .38s cubic-bezier(.32,0,.67,1)",
          maxHeight: "88vh", overflowY: "auto",
          boxShadow: "0 -8px 60px rgba(0,0,0,.25)",
        }}>
          {/* Drag handle */}
          <div style={{ display: "flex", justifyContent: "center", padding: "14px 0 0" }}>
            <div style={{ width: 40, height: 4, background: "#e0ddd8", borderRadius: 2 }} />
          </div>

          {/* Brand in sheet */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 24px 20px", borderBottom: "1px solid var(--border)" }}>
            <img src={hapiLogo} alt="HAPI" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "contain", background: "#f5f5f5", padding: 3 }} />
            <div>
              <div style={{ fontFamily: "var(--font-h)", fontWeight: 800, fontSize: ".9rem", color: "var(--ink-1)" }}>HAPI Law Firm</div>
              <div style={{ fontSize: ".67rem", color: "var(--ink-4)", letterSpacing: .8, textTransform: "uppercase" }}>Ahmad Wandi & Associates</div>
            </div>
          </div>

          {/* Links */}
          <nav style={{ padding: "8px 0" }}>
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={close} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "16px 24px", fontSize: ".97rem", fontWeight: 600,
                color: "var(--ink-1)", borderBottom: "1px solid var(--border)",
                fontFamily: "var(--font-h)",
              }}>
                {l.label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: .35 }}><polyline points="9 18 15 12 9 6"/></svg>
              </a>
            ))}
          </nav>

          {/* CTAs inside sheet */}
          <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
            <a href="#contact" onClick={close} className="btn btn-primary" style={{ width: "100%", padding: "15px", fontSize: ".97rem" }}>
              Konsultasi Sekarang
            </a>
            <a
              href={`https://wa.me/${firm.whatsapp}?text=Halo, saya ingin konsultasi hukum.`}
              target="_blank" rel="noopener noreferrer" onClick={close}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "13px", border: "1.5px solid #25d366", borderRadius: "var(--r-sm)",
                color: "#25d366", fontWeight: 700, fontSize: ".9rem", fontFamily: "var(--font-h)",
              }}
            >
              <IWA /> Chat WhatsApp
            </a>
          </div>
        </div>
      </>

      <style>{`
        @media(max-width:768px){
          .desk-nav{display:none!important}
          .ham-btn{display:flex!important}
        }
      `}</style>
    </>
  );
}

/* ════════════════════════════════════════════════
   HERO
════════════════════════════════════════════════ */
function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100svh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
      padding: "calc(var(--nav-h) + 60px) 0 72px",
    }}>
      {/* BG */}
      <div className="hero-bg" style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${backgroundBanner})`,
        backgroundSize: "cover", backgroundPosition: "center top",
      }} aria-hidden="true" />
      {/* Dark overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(5,0,0,.90) 0%,rgba(18,0,0,.82) 55%,rgba(30,0,0,.76) 100%)" }} aria-hidden="true" />
      {/* Red aura */}
      <div style={{ position: "absolute", bottom: "-15%", right: "-8%", width: "70vw", height: "70vw", maxWidth: 800, background: "radial-gradient(circle,rgba(192,57,43,.30) 0%,rgba(192,57,43,.10) 40%,transparent 68%)", borderRadius: "50%", pointerEvents: "none" }} aria-hidden="true" />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="fade-up">
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "7px 18px 7px 12px", border: "1px solid rgba(192,57,43,.5)",
            borderRadius: 40, fontSize: ".7rem", fontWeight: 700, letterSpacing: 2.5,
            textTransform: "uppercase", color: "rgba(230,100,90,.95)", marginBottom: 28,
            background: "rgba(192,57,43,.09)", backdropFilter: "blur(10px)",
          }}>
            <IScale /> Firma Hukum Profesional · Jakarta
          </div>

          {/* H1 — full gradient transparency treatment */}
          <h1 style={{ marginBottom: 20, lineHeight: 1.08, letterSpacing: "-.5px" }}>
            <span style={{
              background: "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,.82) 60%, rgba(255,255,255,.55) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              display: "block",
            }}>Membela Hak Anda</span>
            <span style={{
              background: "linear-gradient(90deg, rgba(255,255,255,.40) 0%, rgba(220,80,70,.65) 50%, rgba(192,57,43,.45) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              display: "block",
            }}>dengan Integritas</span>
          </h1>

          {/* Subtitle */}
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: "1.02rem", lineHeight: 1.85, marginBottom: 36, maxWidth: 500 }}>
            {firm.subTagline}
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }} className="hero-btns">
            <a href="#contact" className="btn btn-primary" style={{ padding: "14px 30px", fontSize: ".95rem", flex: "1 1 auto", maxWidth: 240 }}>Konsultasi Sekarang</a>
            <a href="#services" className="btn btn-ghost" style={{ padding: "14px 30px", fontSize: ".95rem", flex: "1 1 auto", maxWidth: 220 }}>Lihat Layanan</a>
          </div>

          {/* Trust chips */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["✓ PERADI Tersumpah", "✓ 15+ Tahun Pengalaman", "✓ Konsultasi Gratis"].map(t => (
              <span key={t} style={{
                padding: "5px 13px", borderRadius: 20,
                border: "1px solid rgba(255,255,255,.14)",
                color: "rgba(255,255,255,.6)", fontSize: ".73rem", fontWeight: 500,
                background: "rgba(255,255,255,.05)",
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: `repeat(${stats.length},auto)`,
          gap: "0 36px", marginTop: 52,
          borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 32,
          width: "fit-content",
        }} className="hero-stats">
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "var(--font-h)", fontWeight: 900, fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "#fff", lineHeight: 1 }}>
                {s.value}<span style={{ color: "var(--red-l)", fontSize: "60%" }}>+</span>
              </div>
              <div style={{ fontSize: ".7rem", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,.4)", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .hero-btns a{flex:1;max-width:none!important}
          .hero-stats{grid-template-columns:repeat(3,auto)!important;gap:0 20px!important;overflow-x:auto;padding-bottom:4px}
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════
   ABOUT
════════════════════════════════════════════════ */
function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          {/* Photo */}
          <div className="slide-l">
            {/* Red glow aura behind photo */}
            <div style={{ position: "relative" }}>
              <div style={{
                position: "absolute",
                inset: "-35px -35px -35px -35px",
                background: "radial-gradient(ellipse 85% 90% at 50% 55%, rgba(192,57,43,.35) 0%, rgba(192,57,43,.15) 50%, transparent 75%)",
                borderRadius: "var(--r-xl)",
                zIndex: 0,
                filter: "blur(32px)",
                pointerEvents: "none",
              }} aria-hidden="true" />
              <div style={{ borderRadius: "var(--r-xl)", overflow: "hidden", position: "relative", boxShadow: "0 30px 100px rgba(192,57,43,.25), 0 10px 40px rgba(192,57,43,.15), 0 0 0 1px rgba(192,57,43,.25)", zIndex: 1 }}>
                <img src={photoProfile} alt="Ahmad Wandi S.H., M.H." style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "3/4" }} loading="eager" />
                {/* RED name badge */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "var(--red)", padding: "14px 20px" }}>
                  <div style={{ fontFamily: "var(--font-h)", fontWeight: 700, fontSize: ".92rem", color: "#fff" }}>{lawyer.name}</div>
                  <div style={{ fontSize: ".7rem", color: "rgba(255,255,255,.75)", marginTop: 3, letterSpacing: .4 }}>{lawyer.title}</div>
                </div>
              </div>
            </div>
            {/* Credentials */}
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 6, position: "relative", zIndex: 5 }}>
              {lawyer.certs.map(c => (
                <div key={c} style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 16px", border: "1px solid var(--border)", borderRadius: "var(--r-md)", fontSize: ".85rem", color: "var(--ink-1)", fontWeight: 500, background: "var(--bg)", boxShadow: "var(--shadow-md), 0 0 0 1px rgba(255,255,255,0.5)", transition: "border-color var(--t), box-shadow var(--t)" }}
                  onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--red)"; el.style.boxShadow = "var(--shadow-lg), 0 0 0 3px var(--red-dim)"; }}
                  onMouseOut={e  => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.boxShadow = "var(--shadow-md), 0 0 0 1px rgba(255,255,255,0.5)"; }}
                >
                  <span style={{ color: "var(--red)", flexShrink: 0, display: "flex" }}><ICheck /></span>{c}
                </div>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className="slide-r">
            <span className="label">Tentang Kami</span>
            <h2 style={{ marginBottom: 8, lineHeight: 1.15 }}>{lawyer.name}</h2>
            <span className="hl" style={{ marginBottom: 26 }} />
            <p style={{ fontSize: ".97rem", lineHeight: 1.9, marginBottom: 22 }}>{lawyer.bio}</p>
            <blockquote style={{ borderLeft: "3px solid var(--red)", margin: "0 0 26px", fontStyle: "italic", color: "var(--ink-1)", fontSize: ".93rem", lineHeight: 1.85, background: "var(--red-dim)", padding: "14px 18px", borderRadius: "0 var(--r-lg) var(--r-lg) 0" }}>
              "{lawyer.philosophy}"
            </blockquote>
            <div style={{ fontSize: ".66rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "var(--ink-4)", marginBottom: 12 }}>Pendidikan</div>
            {lawyer.education.map(e => (
              <div key={e.year} style={{ display: "flex", gap: 14, paddingBottom: 11, marginBottom: 11, borderBottom: "1px solid var(--border)", alignItems: "flex-start" }}>
                <span style={{ fontFamily: "var(--font-h)", fontWeight: 700, color: "var(--red)", fontSize: ".78rem", minWidth: 42, flexShrink: 0, padding: "2px 7px", background: "var(--red-dim)", borderRadius: "var(--r-xs)", textAlign: "center", lineHeight: 1.6 }}>{e.year}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: ".87rem", color: "var(--ink-1)" }}>{e.degree}</div>
                  {(e as {inst?: string}).inst && <div style={{ fontSize: ".78rem", color: "var(--ink-4)", marginTop: 2 }}>{(e as {inst?: string}).inst}</div>}
                </div>
              </div>
            ))}
            <a href="#contact" className="btn btn-primary" style={{ marginTop: 18 }}>Konsultasi Sekarang</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════
   SERVICES — dark background image
════════════════════════════════════════════════ */
function Services() {
  const stagger = ["d1", "d2", "d3"];
  return (
    <section id="services" className="svc-bg-section section" style={{ color: "#fff" }}>
      {/* BG photo */}
      <div className="svc-bg-img" style={{ backgroundImage: `url(${backgroundServices})` }} aria-hidden="true" />

      <div className="container">
        <div className="sec-hd fade-up">
          <span className="label" style={{ color: "rgba(255,255,255,.65)" }}>
            <span style={{ background: "rgba(255,255,255,.65)", display: "block", width: 18, height: 2, borderRadius: 1 }} />
            Layanan
          </span>
          <h2 style={{ color: "#fff" }}>Practice Areas</h2>
          <span className="hl hl-c" style={{ background: "linear-gradient(90deg,rgba(255,255,255,.6),transparent)" }} />
          <p style={{ color: "rgba(255,255,255,.55)", marginTop: 14 }}>
            Keahlian hukum mendalam dalam tiga bidang utama untuk melindungi hak dan kepentingan Anda.
          </p>
        </div>

        <div className="g3">
          {services.map((s, idx) => (
            <div key={s.num} className={`svc-card-dark fade-up ${stagger[idx]}`}>
              {/* Watermark # */}
              <div style={{ position: "absolute", top: 14, right: 18, fontFamily: "var(--font-h)", fontWeight: 900, fontSize: "2.8rem", color: "#fff", opacity: .06, lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>{s.num}</div>
              {/* Desktop layout: stacked */}
              <div className="svc-card-inner">
                {/* Icon */}
                <div style={{ width: 46, height: 46, borderRadius: "var(--r-sm)", background: "rgba(192,57,43,.25)", border: "1px solid rgba(192,57,43,.4)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: "var(--red-l)", flexShrink: 0 }} className="svc-icon-wrap">
                  {SVC_ICONS[idx]}
                </div>
                <h3 style={{ fontSize: ".97rem", marginBottom: 7 }}>{s.title}</h3>
                <p style={{ fontSize: ".84rem", lineHeight: 1.7, marginBottom: 16, flexGrow: 1 }} className="svc-desc">{s.desc}</p>
                <ul style={{ display: "flex", flexDirection: "column", gap: 0 }} className="svc-list">
                  {s.points.map((p, pi) => (
                    <li key={p} style={{ display: "flex", gap: 8, fontSize: ".82rem", alignItems: "flex-start", padding: "6px 0", borderTop: "1px solid rgba(255,255,255,.08)" }} className={pi >= 2 ? "svc-extra-point" : ""}>
                      <span style={{ color: "var(--red-l)", flexShrink: 0, marginTop: 2, display: "flex" }}><ICheck /></span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════
   PORTFOLIO
════════════════════════════════════════════════ */
type Cat = "Semua"|"Perdata"|"Pidana"|"Korporasi";
function Portfolio() {
  const [active, setActive] = useState<Cat>("Semua");
  const cats: Cat[] = ["Semua", "Perdata", "Pidana", "Korporasi"];
  const filtered = active === "Semua" ? cases : cases.filter(c => c.cat === active);

  return (
    <section id="portfolio" className="section section-alt">
      <div className="container">
        <div className="sec-hd fade-up">
          <span className="label">Portfolio</span>
          <h2>Case Studies</h2>
          <span className="hl hl-c" />
          <p>Rekam jejak penanganan kasus yang memberikan keadilan bagi ratusan klien.</p>
        </div>

        <div className="filter-bar fade-up d1" style={{ marginBottom: 32 }}>
          {cats.map(c => (
            <button key={c} className={`filter-pill${active === c ? " active" : ""}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>

        <div className="g3">
          {filtered.map((c, i) => (
            <div key={c.id} className={`card port-card fade-up d${Math.min(i + 1, 5)}`}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="port-cat">{c.cat}</span>
                <span style={{ fontSize: ".68rem", color: "var(--ink-4)", display: "flex", alignItems: "center", gap: 3 }}><ITimer />{c.duration}</span>
              </div>
              <p className="port-title" style={{ marginBottom: 8 }}>{c.title}</p>
              <div className="port-badge"><ICheck />{c.result}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════
   PROSES KONSULTASI — dark background image
════════════════════════════════════════════════ */
const STEPS = [
  { num: "01", icon: <IMsg />,  title: "Hubungi Kami",       desc: "Sampaikan permasalahan hukum Anda via WhatsApp, telepon, atau formulir kontak kami." },
  { num: "02", icon: <IClip />, title: "Konsultasi Masalah", desc: "Advokat kami mendengar, menganalisis, dan memahami kasus Anda secara mendalam." },
  { num: "03", icon: <IBulb />, title: "Kami Berikan Solusi", desc: "Kami menyusun strategi hukum terbaik dan memberikan rekomendasi yang jelas dan actionable." },
  { num: "04", icon: <ICal />,  title: "Reservasi Pertemuan", desc: "Tentukan jadwal pertemuan langsung untuk memulai proses pendampingan hukum Anda." },
];

function Proses() {
  return (
    <section id="proses" style={{ position: "relative", overflow: "hidden" }} className="section">
      {/* BG konsultasi image */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${backgroundKonsultasi})`, backgroundSize: "cover", backgroundPosition: "center", zIndex: 0 }} aria-hidden="true" />
      {/* Dark overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(5,0,0,.93) 0%,rgba(18,0,0,.88) 55%,rgba(25,0,0,.85) 100%)", zIndex: 1 }} aria-hidden="true" />
      {/* Red glow bottom */}
      <div style={{ position: "absolute", bottom: "-10%", right: "-5%", width: "50vw", height: "50vw", maxWidth: 600, background: "radial-gradient(circle,rgba(192,57,43,.25) 0%,transparent 65%)", borderRadius: "50%", pointerEvents: "none", zIndex: 1 }} aria-hidden="true" />

      <div className="container proses-on-dark" style={{ position: "relative", zIndex: 2 }}>
        <div className="sec-hd fade-up">
          <span className="label">Cara Kerja</span>
          <h2>Proses Konsultasi</h2>
          <span className="hl hl-c" />
          <p>Proses mudah dan transparan dari kontak pertama hingga penyelesaian masalah hukum Anda.</p>
        </div>

        <div className="proses-grid">
          {STEPS.map((s, i) => (
            <div key={s.num} className={`proses-card fade-up d${i + 1}`}>
              <div className="proses-dot-w">
                <div className="proses-dot">
                  <div className="proses-icon" style={{ background: "rgba(255,255,255,.08)" }}>
                    <span style={{ color: "var(--red-l)" }}>{s.icon}</span>
                  </div>
                </div>
                {i < STEPS.length - 1 && <div className="proses-line on-dark-mob" />}
              </div>
              <div className="proses-body">
                <div style={{ fontSize: ".6rem", fontWeight: 700, letterSpacing: 2, color: "var(--red-l)", marginBottom: 8, textTransform: "uppercase", fontFamily: "var(--font-h)" }}>Langkah {s.num}</div>
                <h3 style={{ fontSize: ".97rem", marginBottom: 8, color: "#fff" }}>{s.title}</h3>
                <p style={{ fontSize: ".84rem", lineHeight: 1.7, color: "rgba(255,255,255,.6)" }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════
   DOKUMENTASI (CAROUSEL)
════════════════════════════════════════════════ */
function Dokumentasi() {
  const [idx,     setIdx]     = useState(0);
  const [hovered, setHovered] = useState(false);
  const perView = 3; // desktop: 3 up
  const total   = galleryPhotos.length;
  const maxIdx  = total - 1;

  useEffect(() => {
    if (hovered) return;
    const t = setInterval(() => setIdx(p => p >= maxIdx ? 0 : p + 1), 4500);
    return () => clearInterval(t);
  }, [hovered, maxIdx]);

  const prev = () => setIdx(p => p <= 0 ? maxIdx : p - 1);
  const next = () => setIdx(p => p >= maxIdx ? 0 : p + 1);

  return (
    <section id="dokumentasi" className="section section-alt" style={{ overflow: "hidden" }}>
      <div className="container">
        <div className="sec-hd fade-up">
          <span className="label">Dokumentasi</span>
          <h2>Galeri Kegiatan</h2>
          <span className="hl hl-c" />
          <p>Rekam jejak aktivitas, persidangan, dan kegiatan operasional firma hukum kami.</p>
        </div>
      </div>

      <div
        style={{ position: "relative", maxWidth: "calc(var(--max-w) + 80px)", margin: "0 auto", padding: "0 40px" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="car-outer"
      >
        {/* Prev / Next */}
        <button onClick={prev} className="car-btn prev" aria-label="Sebelumnya"><IChevL /></button>
        <button onClick={next} className="car-btn next" aria-label="Selanjutnya"><IChevR /></button>

        {/* Track */}
        <div style={{ overflow: "hidden", padding: "8px 0" }}>
          <div className="car-track" style={{ transform: `translateX(calc(-${idx} * (100% / ${perView})))` }}>
            {galleryPhotos.map((p, i) => (
              <div key={p.id} className="car-item" style={{ width: `${100 / perView}%` }}>
                <div className="car-card">
                  <div style={{ overflow: "hidden" }}>
                    <img
                      src={p.src} alt={p.caption} loading="lazy" className="car-img"
                      style={{ transform: i === idx ? "scale(1.04)" : "scale(1)", transition: "transform .6s var(--ease)" }}
                    />
                  </div>
                  <div className="car-caption">{p.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="car-dots">
          {galleryPhotos.map((_, i) => (
            <button key={i} className={`car-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} aria-label={`Foto ${i + 1}`} />
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .car-outer{padding:0 24px!important}
          .car-track{transform:translateX(calc(-${idx} * 100%))!important}
          .car-item{width:100%!important}
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════
   CONTACT
════════════════════════════════════════════════ */
function Contact() {
  const [form,    setForm]    = useState({ name:"",phone:"",service:"",message:"" });
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setSent(true);
    setLoading(false);
  };

  const contactItems = [
    { icon: <IPhone />, label: "Telepon",  value: firm.phone,   href: `tel:${firm.phone}`,     color: "#fef2f2", ic: "var(--red)" },
    { icon: <IWA />,    label: "WhatsApp", value: "Chat via WA", href: `https://wa.me/${firm.whatsapp}`, color: "#f0faf4", ic: "#25d366" },
    { icon: <IMail />,  label: "Email",    value: firm.email,   href: `mailto:${firm.email}`,  color: "#fff8ee", ic: "#e67e22" },
    { icon: <IPin />,   label: "Alamat",   value: firm.address, href: `https://maps.google.com?q=${encodeURIComponent(firm.address)}`, color: "#f0f4ff", ic: "#3498db" },
    { icon: <IClock />, label: "Jam Kerja",value: firm.hours,   href: undefined,               color: "#f8f6ff", ic: "#9b59b6" },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="sec-hd fade-up">
          <span className="label">Kontak</span>
          <h2>Hubungi Kami</h2>
          <span className="hl hl-c" />
          <p>Konsultasi pertama secara gratis. Tim kami siap membantu menyelesaikan permasalahan hukum Anda.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40, alignItems: "start" }} className="contact-grid">
          {/* Form */}
          <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "var(--r-xl)", padding: "clamp(20px,4vw,36px)", boxShadow: "var(--shadow-md)" }} className="slide-l">
            <h3 style={{ marginBottom: 20, fontSize: "1.1rem" }}>Formulir Konsultasi</h3>
            {sent ? (
              <div className="form-ok">
                <span style={{ color: "#276327", display: "flex", flexShrink: 0 }}><ICheck /></span>
                <div>Pesan berhasil terkirim! Tim kami akan menghubungi Anda segera.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="fg">
                    <label>Nama Lengkap *</label>
                    <input type="text" placeholder="John Doe" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                  </div>
                  <div className="fg">
                    <label>No. WhatsApp</label>
                    <input type="tel" placeholder="+62 812-XXXX-XXXX" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
                  </div>
                </div>
                <div className="fg">
                  <label>Layanan yang Dibutuhkan</label>
                  <select value={form.service} onChange={e => setForm(f => ({...f, service: e.target.value}))}>
                    <option value="">— Pilih layanan —</option>
                    {services.map(s => <option key={s.num} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div className="fg">
                  <label>Permasalahan Hukum *</label>
                  <textarea placeholder="Ceritakan permasalahan hukum Anda secara singkat..." required value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "14px", fontSize: ".95rem" }} disabled={loading}>
                  {loading ? "Mengirim..." : "Kirim Pesan"}
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="slide-r">
            <h3 style={{ marginBottom: 16, fontSize: "1rem" }}>Informasi Kontak</h3>
            <div className="cinfo-grid">
              {contactItems.map(item => (
                <a key={item.label} href={item.href ?? "#"} target={item.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="cinfo-card" style={{ textDecoration: "none" }}>
                  <div className="cinfo-icon" style={{ background: item.color, color: item.ic }}>{item.icon}</div>
                  <div className="cinfo-label">{item.label}</div>
                  <div className="cinfo-value" style={{ fontSize: ".82rem" }}>{item.value}</div>
                </a>
              ))}
            </div>

            {/* Map */}
            <div style={{ marginTop: 16, borderRadius: "var(--r-lg)", overflow: "hidden", border: "1px solid var(--border)", height: 200 }}>
              <iframe
                title="Lokasi HAPI Law Firm"
                src={`https://www.google.com/maps?q=${encodeURIComponent(firm.address)}&output=embed`}
                width="100%" height="100%" style={{ border: 0, filter: "grayscale(.2)" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .contact-grid{grid-template-columns:1fr!important;gap:24px!important}
          .slide-l,.slide-r{animation:fadeUp .6s var(--ease) both}
          .cinfo-grid{grid-template-columns:repeat(2,1fr)}
        }
      `}</style>
    </section>
  );
}

/* ════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={hapiLogo} alt="HAPI" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "contain", background: "#fff", padding: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: "var(--font-h)", fontWeight: 700, fontSize: ".88rem", color: "#fff" }}>HAPI Law Firm</div>
              <div style={{ fontSize: ".65rem", color: "rgba(255,255,255,.35)", letterSpacing: .8, textTransform: "uppercase", marginTop: 2 }}>Ahmad Wandi & Associates</div>
            </div>
          </div>

          {/* Copyright */}
          <p style={{ fontSize: ".78rem", color: "rgba(255,255,255,.28)", margin: 0, textAlign: "center", whiteSpace: "nowrap" }}>
            © {new Date().getFullYear()} HAPI Law Firm
          </p>

          {/* Links */}
          <div style={{ display: "flex", gap: 18, justifyContent: "flex-end", flexWrap: "wrap" }}>
            {[{l:"Tentang",h:"#about"},{l:"Layanan",h:"#services"},{l:"Kontak",h:"#contact"}].map(x => (
              <a key={x.h} href={x.h} style={{ fontSize: ".8rem", color: "rgba(255,255,255,.4)", transition: "color .2s" }}
                onMouseOver={e => (e.currentTarget as HTMLElement).style.color = "var(--red-l)"}
                onMouseOut={e  => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.4)"}
              >{x.l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════════════
   APP ROOT
════════════════════════════════════════════════ */
export default function App() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Proses />
        <Dokumentasi />
        <Contact />
      </main>
      <Footer />

      {/* WA Float */}
      <a href={`https://wa.me/${firm.whatsapp}?text=Halo, saya ingin konsultasi hukum dengan HAPI Law Firm.`}
        className="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp">
        <IWA />
      </a>

      {/* Scroll top */}
      <button className={`scroll-top${showTop ? " show" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Ke atas">
        <IChevUp />
      </button>

      {/* Mobile: elegant WA float handles CTA */}
    </>
  );
}
