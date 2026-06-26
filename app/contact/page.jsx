import SiteHeader from "../components/SiteHeader";

export const metadata = { title: "Contact | EFERATA IMPORT EXPORT PLC" };

export default function ContactPage() {
  return (
    <main className="landing-shell subpage-shell">
      <section className="content-section contact-section subpage-section">
        <SiteHeader />
        <div className="section-heading subpage-heading">
          <span className="eyebrow">Contact Our Team</span>
          <h1>Start an Export Inquiry</h1>
          <p>Contact EFERATA IMPORT EXPORT PLC for Oil Seeds Export, Frankincense Export, Agricultural Products, and International Trade opportunities.</p>
        </div>
        <article className="content-card contact-card">
          <div className="contact-visual contact-logo-visual"><img src="/images/new logo.png" alt="EFERATA IMPORT EXPORT PLC logo" /></div>
          <div><span className="card-label">Company</span><strong>EFERATA IMPORT EXPORT PLC</strong></div>
          <div><span className="card-label">Contact Person</span><strong>Yohannes Areaya</strong></div>
          <div><span className="card-label">Phone</span><a href="tel:+251911688948">+251 911 688 948</a></div>
          <div><span className="card-label">WhatsApp</span><a href="https://wa.me/251988867778">098 886 7778</a><br /><a href="https://wa.me/41767175522">+41 76 717 55 22</a></div>
          <div><span className="card-label">Email</span><a href="mailto:eferataimportandexportplc@gmail.com">eferataimportandexportplc@gmail.com</a></div>
          <div className="hero-actions"><a className="btn btn-primary" href="mailto:eferataimportandexportplc@gmail.com">Get Export Quote</a><a className="btn btn-secondary" href="https://wa.me/251988867778">Contact Our Team</a></div>
        </article>
      </section>
    </main>
  );
}
