import { products } from "../content";

const quickLinks = [
  ["Home", "/", "home"],
  ["Services", "/services", "service"],
  ["Products", "/products", "product"],
  ["About", "/about", "about"],
  ["Contact", "/contact", "contact"],
];

const iconPaths = {
  home: <><path d="M4 11.2 12 4l8 7.2" /><path d="M6.5 10.5V20h11v-9.5" /><path d="M10 20v-5h4v5" /></>,
  service: <><path d="M5 7h14" /><path d="M7 7v13h10V7" /><path d="M9 11h6M9 15h6" /><path d="M9 4h6v3H9z" /></>,
  product: <><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" /><path d="m4.5 8 7.5 4 7.5-4" /><path d="M12 12v8.5" /></>,
  about: <><circle cx="12" cy="8" r="3" /><path d="M5.5 20c1.1-3.4 3.3-5 6.5-5s5.4 1.6 6.5 5" /></>,
  contact: <><path d="M4 6h16v12H4z" /><path d="m4.5 7 7.5 6 7.5-6" /></>,
  seed: <><path d="M12 20c4.4-2.1 6.8-5.1 6.8-9.2-4.1.1-6.3 2.4-6.8 9.2Z" /><path d="M12 20C7.6 17.9 5.2 14.9 5.2 10.8c4.1.1 6.3 2.4 6.8 9.2Z" /><path d="M12 20V6" /></>,
  user: <><circle cx="12" cy="7.5" r="3" /><path d="M5.5 20c1.1-3.6 3.3-5.4 6.5-5.4s5.4 1.8 6.5 5.4" /></>,
  mail: <><path d="M4 6h16v12H4z" /><path d="m4.5 7 7.5 6 7.5-6" /></>,
  phone: <><path d="M7 4h3l1.3 4-2 1.2c1 2.1 2.4 3.5 4.5 4.5l1.2-2 4 1.3v3c0 1.1-.9 2-2 2C9.8 19 5 14.2 5 7c0-1.1.9-3 2-3Z" /></>,
  globe: <><circle cx="12" cy="12" r="8" /><path d="M4 12h16" /><path d="M12 4c2.2 2.4 3.2 5.1 3.2 8s-1 5.6-3.2 8" /><path d="M12 4c-2.2 2.4-3.2 5.1-3.2 8s1 5.6 3.2 8" /></>,
  quote: <><path d="M5 12h10" /><path d="m12 8 4 4-4 4" /><path d="M4 5h16v14H4z" /></>,
  whatsapp: <><path d="M5.5 18.5 6.4 15A7 7 0 1 1 9 17.6l-3.5.9Z" /><path d="M9.5 8.7c.4 2.4 1.8 3.8 4.2 4.5" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  shield: <><path d="M12 3 5 6v5.2c0 4.3 2.8 7.7 7 9.8 4.2-2.1 7-5.5 7-9.8V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
};

function FooterIcon({ name }) {
  return (
    <span className="footer-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">{iconPaths[name]}</svg>
    </span>
  );
}

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
<div className="footer-inner">
        <section className="footer-brand-panel">
          <a className="footer-brand" href="/" aria-label="EFERATA home">
            <span className="footer-logo"><img src="/images/new logo.png" alt="EFERATA IMPORT EXPORT PLC logo" /></span>
            <span><strong>EFERATA</strong><small>IMPORT EXPORT PLC</small></span>
          </a>
          <p>
            Ethiopian import-export partner supplying selected agricultural products, oil seeds,
            frankincense, and export coordination for global buyers.
          </p>
          <a className="footer-primary" href="/contact">Get export quote <FooterIcon name="arrow" /></a>
        </section>

        <nav className="footer-column" aria-label="Footer quick links">
          <h2>Quick Links</h2>
          {quickLinks.map(([label, href, icon]) => <a key={label} href={href}><FooterIcon name={icon} />{label}</a>)}
        </nav>

        <nav className="footer-column" aria-label="Footer product links">
          <h2>Export Products</h2>
          {products.slice(0, 5).map(({ title, slug }) => <a key={slug} href={`/products#${slug}`}><FooterIcon name="seed" />{title}</a>)}
        </nav>

        <section className="footer-column footer-contact">
          <h2>Contact</h2>
          <span><FooterIcon name="user" />Tsegaw Gebeyaw</span>
          <span><FooterIcon name="shield" />Eferata Import Export PLC</span>
          <a href="mailto:info@eferata.com"><FooterIcon name="mail" />info@eferata.com</a>
          <a href="tel:+251911688948"><FooterIcon name="phone" />+251 911 688 948 / +251 918 666 779</a>
          <a href="https://t.me/+251918666779"><FooterIcon name="arrow" />Telegram: +251 918 666 779</a>
          <a href="https://wa.me/251988867778"><FooterIcon name="whatsapp" />WhatsApp: +251 988 867 778</a>
          <small><FooterIcon name="globe" />Global Export Support</small>
        </section>
      </div>

      <div className="footer-bottom">
        <span>Copyright 2026 EFERATA IMPORT EXPORT PLC</span>
        <span>Quality | Integrity | Sustainable Trade</span>
      </div>
    </footer>
  );
}
