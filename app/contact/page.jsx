import SiteHeader from "../components/SiteHeader";
import ContactForm from "../components/ContactForm";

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
          <ContactForm />
        </article>
      </section>
    </main>
  );
}
