import SiteHeader from "../components/SiteHeader";
import { products } from "../content";

export const metadata = { title: "Products | EFERATA IMPORT EXPORT PLC" };

export default function ProductsPage() {
  return (
    <main className="landing-shell subpage-shell">
      <section className="content-section subpage-section">
        <SiteHeader />
        <div className="section-heading subpage-heading">
          <span className="eyebrow">Featured Export Products</span>
          <h1>Premium Ethiopian Export Products</h1>
          <p>Sesame Seeds, Soybeans, Sunflower Seeds, Niger Seeds, Frankincense, and Agricultural Commodities for International Trade.</p>
        </div>
        <div className="section-grid product-grid">
          {products.map(({ title, slug, image, description, note }) => (
            <article className="content-card product-card product-detail-card" id={slug} key={title}>
              <img src={image} alt={`${title} export product`} />
              <div>
                <span className="card-label">Export Product</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="product-note"><strong>Note:</strong> {note}</p>
                <a className="read-more" href="/contact">Ask about this product</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
