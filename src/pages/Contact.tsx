import { useState, type FormEvent } from "react";
import Card from "../components/Card";
import CTAButton from "../components/CTAButton";
import { firmInfo } from "../utils/data";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Hubungi Kami</h1>
          <p>Siap membantu Anda. Konsultasi pertama gratis, tanpa komitmen.</p>
          <div className="breadcrumb">
            <a href="/">Beranda</a>
            <span className="breadcrumb-sep">›</span>
            <span>Kontak</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div className="contact-form">
              <h3>Kirim Pesan</h3>
              {submitted ? (
                <div className="form-success">
                  ✅ Pesan Anda telah terkirim! Kami akan menghubungi Anda dalam 24 jam.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Nama Lengkap *</label>
                      <input id="name" name="name" type="text" placeholder="Budi Santoso" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" placeholder="budi@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">No. Telepon / WhatsApp</label>
                    <input id="phone" name="phone" type="tel" placeholder="+62 812-3456-7890" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Layanan yang Dibutuhkan</label>
                    <select id="service" name="service" value={form.service} onChange={handleChange}>
                      <option value="">-- Pilih Layanan --</option>
                      <option value="perdata">Hukum Perdata</option>
                      <option value="pidana">Hukum Pidana</option>
                      <option value="korporasi">Hukum Korporasi</option>
                      <option value="konsultasi">Konsultasi Umum</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Ceritakan Permasalahan Anda *</label>
                    <textarea id="message" name="message" placeholder="Jelaskan permasalahan hukum Anda secara singkat..." value={form.message} onChange={handleChange} required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
                    📨 Kirim Pesan
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div>
              <h3 style={{ marginBottom: 24 }}>Informasi Kontak</h3>
              <div className="contact-info-item">
                <div className="contact-info-icon">📞</div>
                <div>
                  <div className="contact-info-label">Telepon</div>
                  <div className="contact-info-value"><a href={`tel:${firmInfo.phone}`}>{firmInfo.phone}</a></div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">💬</div>
                <div>
                  <div className="contact-info-label">WhatsApp</div>
                  <div className="contact-info-value">
                    <a href={`https://wa.me/${firmInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      Chat via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">✉️</div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value"><a href={`mailto:${firmInfo.email}`}>{firmInfo.email}</a></div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div>
                  <div className="contact-info-label">Alamat Kantor</div>
                  <div className="contact-info-value">{firmInfo.address}</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">🕒</div>
                <div>
                  <div className="contact-info-label">Jam Operasional</div>
                  <div className="contact-info-value">Senin – Jumat: 08.00 – 17.00 WIB</div>
                </div>
              </div>

              {/* Maps */}
              <div className="maps-embed">
                <iframe
                  src={firmInfo.mapsEmbed}
                  title="Lokasi Ahmad Wandi & Associates"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div style={{ marginTop: 28 }}>
                <CTAButton
                  label="Chat WhatsApp Sekarang"
                  href={`https://wa.me/${firmInfo.whatsapp}?text=Halo, saya ingin konsultasi hukum.`}
                  variant="primary"
                  icon="💬"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header">
            <h2>Pertanyaan yang Sering Diajukan</h2>
          </div>
          <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { q: "Apakah konsultasi pertama gratis?", a: "Ya, konsultasi pertama sepenuhnya gratis dan tanpa kewajiban untuk melanjutkan ke tahap berikutnya." },
              { q: "Berapa lama proses penanganan kasus?", a: "Durasi bervariasi tergantung jenis dan kompleksitas kasus. Rata-rata 2–12 bulan. Kami akan memberikan estimasi setelah analisis kasus." },
              { q: "Apakah ada layanan konsultasi online?", a: "Ya, kami menyediakan konsultasi via video call, telepon, dan WhatsApp untuk kenyamanan klien di seluruh Indonesia." },
              { q: "Bagaimana sistem pembayaran honorarium?", a: "Kami menawarkan skema pembayaran yang transparan dan fleksibel, disesuaikan dengan jenis dan kompleksitas layanan hukum yang dibutuhkan." },
            ].map((faq, i) => (
              <Card key={i}>
                <div style={{ padding: "20px 24px" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, marginBottom: 8, display: "flex", gap: 10 }}>
                    <span style={{ color: "var(--primary)" }}>Q.</span> {faq.q}
                  </div>
                  <p style={{ fontSize: "0.93rem", margin: 0, paddingLeft: 20 }}>{faq.a}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
