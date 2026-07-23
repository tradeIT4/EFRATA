import SiteHeader from "./components/SiteHeader";
import Image from "next/image";
import ContactForm from "./components/ContactForm";
import ContactDetails from "./components/ContactDetails";
import FAQAccordion from "./components/FAQAccordion";
import LocalizedText from "./components/LocalizedText";
import { faqs, insights, products, testimonials } from "./content";

const stats = [
  ["2026", "Established", "የተመሠረተበት"],
  ["6", "Export Services", "የወጪ ንግድ አገልግሎቶች"],
  ["6", "Featured Products", "ተመራጭ ምርቶች"],
  ["Global", "Trade Focus", "የንግድ ትኩረት", "ዓለም አቀፍ"],
];

const services = [
  ["Oil Seeds Export", "Premium Ethiopian oil seeds prepared for Global Export and International Trade.", "seeds"],
  ["Frankincense Export", "Natural frankincense sourced for buyers seeking reliable Ethiopian Export Company partners.", "resin"],
  ["Agricultural Commodities", "Quality Agricultural Products and Agricultural Commodities for international buyers.", "harvest"],
  ["International Supply & Distribution", "Coordinated supply channels connecting Ethiopian producers with global markets.", "network"],
  ["Export Trade Services", "Professional Import Export PLC services focused on documentation, reliability, and trade support.", "trade"],
  ["Global Logistics Coordination", "End-to-end coordination for smooth international movement of export products.", "logistics"],
];

const whyChooseUs = [
  ["Premium Quality Products", "Carefully selected agricultural and natural products prepared for export buyers."],
  ["Reliable Global Supply Chain", "Coordinated sourcing, export handling, and logistics support for international delivery."],
  ["Competitive Pricing", "Fair export pricing built for long-term supplier and buyer relationships."],
  ["Trusted International Trade Partner", "Professional Import Export PLC service with integrity, reliability, and clear communication."],
  ["Sustainable Business Practices", "Responsible trade focused on local producers, quality sourcing, and durable partnerships."],
  ["Customer-Focused Service", "Fast quote support, responsive communication, and practical buyer assistance."],
];

const trustMetrics = [
  ["2026", "Established"],
  ["6", "Export Categories"],
  ["Global", "Buyer Network"],
];

const values = [
  ["Integrity", "shield"],
  ["Quality", "diamond"],
  ["Professionalism", "briefcase"],
  ["Customer Satisfaction", "heart"],
  ["Sustainability", "leaf"],
  ["Reliability", "anchor"],
];

const achievements = [
  "Expanding international operations",
  "Building strong relationships with local suppliers",
  "Establishing partnerships with global buyers",
];

function ServiceIcon({ type }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    seeds: <><path {...common} d="M12 20c4.5-2.2 7-5.3 7-9.5C14.8 10.6 12.5 13 12 20Z" /><path {...common} d="M12 20C7.5 17.8 5 14.7 5 10.5c4.2.1 6.5 2.5 7 9.5Z" /><path {...common} d="M12 20V6" /></>,
    resin: <><path {...common} d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11Z" /><path {...common} d="M9.2 14.2c.7 1.5 1.8 2.3 3.5 2.5" /></>,
    harvest: <><path {...common} d="M4 19h16" /><path {...common} d="M7 19V9c0-2.2 1.8-4 4-4h6v14" /><path {...common} d="M7 12h10" /><path {...common} d="M11 19v-7" /></>,
    network: <><circle {...common} cx="6" cy="7" r="2.5" /><circle {...common} cx="18" cy="7" r="2.5" /><circle {...common} cx="12" cy="18" r="2.5" /><path {...common} d="m8.2 8.5 2.8 7M15.8 8.5l-2.8 7M8.5 7h7" /></>,
    trade: <><path {...common} d="M4 8h13l3 4v6H4V8Z" /><path {...common} d="M7 8V5h7v3" /><path {...common} d="M8 14h8" /><path {...common} d="m14 12 2 2-2 2" /></>,
    logistics: <><path {...common} d="M3 8h11v8H3V8Z" /><path {...common} d="M14 11h4l3 3v2h-7v-5Z" /><circle {...common} cx="7" cy="18" r="2" /><circle {...common} cx="18" cy="18" r="2" /></>,
  };

  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

function ValueIcon({ type }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" };
  const icons = {
    shield: <><path {...common} d="M12 3 5 6v5.2c0 4.3 2.8 7.7 7 9.8 4.2-2.1 7-5.5 7-9.8V6l-7-3Z" /><path {...common} d="m9 12 2 2 4-4" /></>,
    diamond: <><path {...common} d="M6.5 4h11L21 9l-9 11L3 9l3.5-5Z" /><path {...common} d="M3 9h18M9 4l-2 5 5 11 5-11-2-5" /></>,
    briefcase: <><path {...common} d="M9 7V5h6v2" /><path {...common} d="M4 7h16v11H4V7Z" /><path {...common} d="M4 12h16M10 12v2h4v-2" /></>,
    heart: <><path {...common} d="M20.4 5.8a5 5 0 0 0-7.1 0L12 7.1l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7.1Z" /></>,
    leaf: <><path {...common} d="M20 4c-7.5.3-12.5 4-14 11 5.7.9 11.4-1.8 14-11Z" /><path {...common} d="M6 15c2.8-2.8 6.1-4.7 10-5.8" /></>,
    anchor: <><path {...common} d="M12 3v13" /><circle {...common} cx="12" cy="5" r="2" /><path {...common} d="M5 11h14" /><path {...common} d="M7 16c1.3 3 3 4 5 4s3.7-1 5-4" /><path {...common} d="m5 16 2-2 2 2M15 16l2-2 2 2" /></>,
  };

  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[type]}</svg>;
}
export default function HomePage() {
  return (
    <main className="landing-shell">
      <section className="hero" aria-label="EFERATA IMPORT EXPORT PLC">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <SiteHeader />

        <div className="hero-grid">
          <div className="hero-copy">
            <LocalizedText as="span" en="Ethiopian Export Company" am="የኢትዮጵያ የወጪ ንግድ ድርጅት" />
            <LocalizedText as="h1" en={<>EFERATA<br />IMPORT EXPORT</>} am={<>ኤፍራታ<br />ኢምፖርት ኤክስፖርት</>} />
            <LocalizedText as="p" en="Connecting Ethiopian Agricultural Products to Global Markets through quality, reliability, sustainability, and customer-focused International Trade." am="ጥራትን፣ አስተማማኝነትን፣ ዘላቂነትንና ለደንበኛ ቅድሚያ የሚሰጥ አገልግሎትን በማስቀደም፣ የኢትዮጵያ የግብርና ምርቶችን ከዓለም አቀፍ ገበያዎች ጋር እናገናኛለን።" />
            <div className="hero-actions">
              <a className="btn btn-primary" href="/contact"><LocalizedText en="Get Export Quote" am="የወጪ ንግድ ዋጋ ይጠይቁ" /></a>
              <a className="btn btn-secondary" href="/contact"><LocalizedText en="Contact Our Team" am="ቡድናችንን ያግኙ" /></a>
            </div>
          </div>

          <div className="floating-ui" aria-label="Export company dashboard preview">
            <article className="glass-card review-card" id="reviews">
              <div>
                <LocalizedText as="span" en="Buyer Assurance" am="ለገዢዎች የጥራት ማረጋገጫ" />
                <strong><LocalizedText en="Quality" am="ጥራት" /><span>+</span></strong>
              </div>
              <LocalizedText as="span" en="Farm to port controls" am="ከእርሻ እስከ ወደብ የጥራት ቁጥጥር" />
            </article>

            <article className="glass-card tracking-card" id="track-shipment">
              <div className="card-topline">
                <LocalizedText as="span" en="Global Export Route" am="ዓለም አቀፍ የወጪ ንግድ መስመር" />
                <LocalizedText as="span" en="Ready for Buyers" am="ለገዢዎች ዝግጁ" />
              </div>
              <div className="route-row">
                <LocalizedText as="strong" en="Ethiopia" am="ኢትዮጵያ" />
                <svg viewBox="0 0 180 32" aria-hidden="true">
                  <path className="route-path" d="M8 16 C46 4 72 28 108 16 S154 8 172 16" fill="none" />
                  <circle className="route-dot" r="4" />
                </svg>
                <LocalizedText as="strong" en="Global Markets" am="ዓለም አቀፍ ገበያዎች" />
              </div>
              <div className="progress-line"><span /></div>
            </article>

            <article className="glass-card booking-card" id="quote">
              <LocalizedText as="span" en="Export Inquiry" am="የወጪ ንግድ ጥያቄ" />
              <div className="booking-main">
                <span className="container-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M3.4 7.8 12 12l8.6-4.2M12 12v8.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <div>
                  <LocalizedText as="strong" en="Seed Exports & Frankincense" am="የዘር ምርቶችና ዕጣን ወጪ ንግድ" />
                  <LocalizedText as="p" en="Export quote and buyer support available" am="የዋጋ ማቅረቢያና የገዢ ድጋፍ ይገኛል" />
                </div>
              </div>
              <a className="booking-button" href="/contact"><LocalizedText en="Get Export Quote" am="የወጪ ንግድ ዋጋ ይጠይቁ" /></a>
            </article>

            <article className="glass-card stats-card" id="about">
              {stats.map(([value, label, labelAm, valueAm = value]) => <div key={label}><LocalizedText as="strong" en={value} am={valueAm} /><LocalizedText en={label} am={labelAm} /></div>)}
            </article>
          </div>
        </div>
      </section>

      <section className="content-section" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <span className="eyebrow">Import Export PLC Services</span>
          <h2 id="services-title">Export Trade Services</h2>
          <p>EFERATA IMPORT EXPORT PLC supplies Agricultural Commodities and coordinates Global Export opportunities for international buyers.</p>
        </div>
        <div className="section-grid service-grid">
          {services.map(([title, description, icon]) => (
            <article className="content-card service-card" key={title}>
              <span className="service-icon"><ServiceIcon type={icon} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="products" aria-labelledby="products-title">
        <div className="section-heading">
          <span className="eyebrow">Featured Export Products</span>
          <h2 id="products-title">Featured Export Products</h2>
          <p>Premium Ethiopian Sesame Seeds, Soybeans, Sunflower Seeds, Niger Seeds, Frankincense, and Agricultural Commodities selected for quality, consistency, and sustainable trade.</p>
        </div>
        <div className="section-grid product-grid">
          {products.map(({ title, slug, image, description, note }) => (
            <a className="content-card product-card product-card-link" href={`/products#${slug}`} key={title} aria-label={`Read details about ${title}`}>
              <Image src={image} alt={`${title} export product`} width={720} height={405} sizes="(max-width: 960px) 100vw, 50vw" />
              <div>
                <span className="card-label">Featured Product</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="product-note">{note}</p>
                <span className="read-more">Read product details</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="content-section image-split-section" aria-labelledby="why-title">
        <div className="section-heading">
          <span className="eyebrow">Why Choose Us</span>
          <h2 id="why-title">Trusted International Trade Partner</h2>
          <p>Our website goals are to showcase products, generate international business leads, build trust, promote export opportunities, and make contact easy.</p>
        </div>
        <div className="image-backed-layout trust-layout">
          <div>
            <div className="trust-metrics">
              {trustMetrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
            </div>
            <div className="section-grid feature-grid trust-grid">
              {whyChooseUs.map(([title, description]) => (
                <article className="content-card feature-card trust-card" key={title}>
                  <span>{"\u2713"}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
          </div>
          <article className="content-card visual-card trust-visual-card">
            <Image src="/images/New%20folder/7.%20Export%20%26%20Logistics.jpg" alt="Global export logistics coordination" width={720} height={540} sizes="(max-width: 960px) 100vw, 42vw" />
            <div><span className="card-label">Global Export</span><strong>Reliable routes for international buyers</strong><p>From Ethiopian producers to international markets with professional coordination.</p></div>
          </article>
        </div>
      </section>

      <section className="content-section split-section" id="about" aria-labelledby="about-title">
        <div className="section-heading align-left">
          <span className="eyebrow">About EFERATA</span>
          <h2 id="about-title">About EFERATA IMPORT EXPORT PLC</h2>
          <p>EFERATA IMPORT EXPORT PLC connects Ethiopian agricultural producers with international markets by supplying premium-quality agricultural and natural products. Our company focuses on integrity, professionalism, sustainability, and long-term partnerships with buyers worldwide.</p>
          <p>Established on January 1, 2026, the company specializes in importing and exporting agricultural and natural products while connecting local producers with international buyers.</p>
        </div>
        <div className="content-card mission-card">
          <span className="card-label">Mission</span>
          <p>To supply high-quality agricultural and natural products to global markets while creating value for customers, suppliers, and communities.</p>
          <span className="card-label">Vision</span>
          <p>To become a trusted and leading import-export company recognized for excellence, integrity, and sustainable trade practices worldwide.</p>
        </div>
      </section>

      <section className="content-section" aria-labelledby="values-title">
        <div className="section-heading"><span className="eyebrow">Core Values</span><h2 id="values-title">Quality, Integrity, Sustainability</h2></div>
        <div className="values-row">{values.map(([value, icon]) => <span className="value-pill" key={value}><i><ValueIcon type={icon} /></i>{value}</span>)}</div>
      </section>

      <section className="content-section split-section" aria-labelledby="achievements-title">
        <div>
          <div className="section-heading align-left"><span className="eyebrow">Achievements</span><h2 id="achievements-title">Building Export Opportunities</h2></div>
          <div className="timeline-list">{achievements.map((achievement) => <article className="content-card timeline-card" key={achievement}><span /><p>{achievement}</p></article>)}</div>
        </div>
        <article className="content-card ceo-card">
          <span className="card-label">CEO Message</span>
          <blockquote>"We are committed to providing quality products and building long-term partnerships through trust, reliability, and excellent service."</blockquote>
        </article>
      </section>

      <section className="content-section faq-section" aria-labelledby="faq-title">
        <div className="faq-layout">
          <div className="section-heading align-left"><span className="eyebrow">Buyer Information</span><h2 id="faq-title">Frequently Asked Questions</h2><p>Clear answers about our products, quality standards, trade terms, and bulk export inquiries.</p><a className="btn btn-primary faq-contact-link" href="/contact">Ask another question</a></div>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <section className="content-section testimonials-section" aria-labelledby="testimonials-title">
        <div className="section-heading">
          <span className="eyebrow">Sample Customer Feedback</span>
          <h2 id="testimonials-title">Testimonials</h2>
          <p>Demonstration content for layout review. Replace these samples with verified customer statements before publishing.</p>
        </div>
        <div className="section-grid testimonials-grid">
          {testimonials.map(({ name, role, location, text, rating, isSample }) => (
            <article className="content-card testimonial-card" key={name}>
              <div className="testimonial-card-topline"><span className="quote-mark" aria-hidden="true">&ldquo;</span>{isSample && <span className="placeholder-label">Sample testimonial</span>}</div>
              <p>{text}</p>
              <p className="testimonial-rating" aria-label={`${rating} out of 5 stars`}>{"★".repeat(rating)}</p>
              <footer><span className="testimonial-avatar" aria-hidden="true">{name.charAt(7)}</span><div><strong>{name}</strong><span>{role} / {location}</span></div></footer>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section insights-section" aria-labelledby="insights-title">
        <div className="section-heading"><span className="eyebrow">Industry Insights</span><h2 id="insights-title">Practical Guidance for Global Buyers</h2><p>Explore quality, payment, and logistics considerations for sourcing Ethiopian agricultural commodities.</p></div>
        <div className="section-grid insights-grid">{insights.map(({ category, title, summary, href }) => <article className="content-card insight-card" key={title}><span className="card-label">{category}</span><h3>{title}</h3><p>{summary}</p><a className="read-more" href={href}>Discuss this topic with our team</a></article>)}</div>
      </section>

      <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-heading">
          <span className="eyebrow">Contact Our Team</span>
          <h2 id="contact-title">Start an Export Inquiry</h2>
          <p>Contact EFERATA IMPORT EXPORT PLC for Oil Seeds Export, Frankincense Export, Agricultural Products, and International Trade opportunities.</p>
        </div>
        <div className="contact-layout">
          <ContactDetails />
          <article className="content-card contact-card"><ContactForm /></article>
        </div>
      </section>
    </main>
  );
}














