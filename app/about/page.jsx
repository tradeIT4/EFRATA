import SiteHeader from "../components/SiteHeader";
import { achievements, whyChooseUs } from "../content";

export const metadata = { title: "About | EFERATA IMPORT EXPORT PLC" };

export default function AboutPage() {
  return (
    <main className="landing-shell subpage-shell">
      <section className="content-section subpage-section">
        <SiteHeader />
        <div className="section-heading subpage-heading">
          <span className="eyebrow">About EFERATA</span>
          <h1>About EFERATA IMPORT EXPORT PLC</h1>
          <p>EFERATA IMPORT EXPORT PLC connects Ethiopian agricultural producers with international markets through integrity, professionalism, sustainability, and long-term partnerships.</p>
        </div>
        <div className="split-section">
          <div className="content-card mission-card">
            <span className="card-label">Mission</span>
            <p>To supply high-quality agricultural and natural products to global markets while creating value for customers, suppliers, and communities.</p>
            <span className="card-label">Vision</span>
            <p>To become a trusted and leading import-export company recognized for excellence, integrity, and sustainable trade practices worldwide.</p>
          </div>
          <div className="timeline-list">
            {achievements.map((achievement) => <article className="content-card timeline-card" key={achievement}><span /><p>{achievement}</p></article>)}
          </div>
        </div>
        <div className="section-grid feature-grid subpage-feature-grid">
          {whyChooseUs.map(([title, description]) => <article className="content-card feature-card trust-card" key={title}><span>✓</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
        </div>
      </section>
    </main>
  );
}
