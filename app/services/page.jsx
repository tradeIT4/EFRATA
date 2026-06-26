import SiteHeader from "../components/SiteHeader";
import { services } from "../content";

export const metadata = { title: "Services | EFERATA IMPORT EXPORT PLC" };

export default function ServicesPage() {
  return (
    <main className="landing-shell subpage-shell">
      <section className="content-section subpage-section">
        <SiteHeader />
        <div className="section-heading subpage-heading">
          <span className="eyebrow">Import Export PLC Services</span>
          <h1>Export Trade Services</h1>
          <p>Professional services for Ethiopian Agricultural Products, Agricultural Commodities, and Global Export opportunities.</p>
        </div>
        <div className="section-grid service-grid">
          {services.map(([title, description]) => (
            <article className="content-card service-card" key={title}>
              <span className="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l3 4v6H4V8Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M7 8V5h7v3M8 14h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
