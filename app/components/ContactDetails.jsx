const contactItems = [
  { label: "Email", value: "info@eferata.com", href: "mailto:info@eferata.com", icon: "@" },
  { label: "Phone", value: "+251 911 688 948 / +251 918 666 779", href: "tel:+251911688948", icon: "P" },
  { label: "Telegram", value: "+251 918 666 779", href: "https://t.me/+251918666779", icon: "T" },
  { label: "WhatsApp", value: "+251 988 867 778", href: "https://wa.me/251988867778", icon: "W" },
];

export default function ContactDetails() {
  return (
    <aside className="content-card contact-details" aria-label="Eferata contact details">
      <span className="contact-details-kicker">Direct contact</span>
      <h2>Tsegaw Gebeyaw</h2>
      <p className="contact-company">Eferata Import Export PLC</p>
      <address className="contact-details-list">
        {contactItems.map(({ label, value, href, icon }) => (
          <a href={href} key={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
            <span className="contact-details-icon" aria-hidden="true">{icon}</span>
            <span><small>{label}</small><strong>{value}</strong></span>
          </a>
        ))}
      </address>
    </aside>
  );
}