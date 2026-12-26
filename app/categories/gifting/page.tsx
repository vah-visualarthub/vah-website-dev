
const BASE_PATH = "/vah-website-dev";

const products = [
  {
    name: "Personalized Mugs",
    folder: "personalized-mugs",
    description:
      "Make everyday moments special with a mug personalized with your favourite photo, name or message.",
  },
  {
    name: "Acrylic Magnetic Photo Frame",
    folder: "acrylic-magnetic-photo-frames",
    description:
      "Turn a favourite photograph into a beautiful keepsake for your home or someone special.",
  },
  {
    name: "MDF Photo Keychains",
    folder: "mdf-photo-keychains",
    description:
      "Carry your favourite memories wherever you go with personalized photo keychains.",
  },
  {
    name: "Red Fur Photo Cushion",
    folder: "red-fur-photo-cushions",
    description:
      "Add a personal touch to your space with a soft photo cushion made special with your picture.",
  },
];

export default function GiftingPage() {
  const whatsappMessage =
    "Hi VAH! I'm interested in your personalized gifting products. Please share more details.";

  const whatsappLink = `https://wa.me/919398287399?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="category-page">
      <header className="site-header">
        <a href={`${BASE_PATH}/`} className="brand">
          <span className="brand-name">VAH</span>
          <span className="brand-caption">VISUAL ART HUB</span>
        </a>

        <nav className="main-nav">
          <a href={`${BASE_PATH}/`}>Home</a>
          <a href={`${BASE_PATH}/#categories`}>Categories</a>
          <a href={`${BASE_PATH}/#products`}>Products</a>
          <a href={`${BASE_PATH}/#about`}>About Us</a>
        </nav>

        <a href={whatsappLink} className="header-cta" target="_blank" rel="noopener noreferrer">
          Enquire Now <span>↗</span>
        </a>
      </header>

      <section className="category-hero">
        <div className="category-hero-content">
          <span className="eyebrow">VAH COLLECTION · 01</span>
          <h1>Gifting &amp; Personalization</h1>
          <p>
            Thoughtful personalized gifts for celebrations, special people
            and everyday moments. Give your memories a personal touch.
          </p>
          <a href="#category-products" className="button-primary">
            Explore Collection <span>↓</span>
          </a>
        </div>

        <div className="category-hero-image">
          <img
            src={`${BASE_PATH}/images/02-categories/personalized-gifting/category-image.png`}
            alt="VAH personalized gifting collection"
          />
        </div>
      </section>

      <section className="category-products-section" id="category-products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MADE PERSONAL FOR YOU</span>
            <h2>Gifts with a personal touch.</h2>
          </div>
          <p>
            Explore our selection of personalized gifts. Have a different
            idea in mind? Tell us what you are looking for.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.folder}>
              <div className="product-visual">
                <img
                  src={`${BASE_PATH}/images/03-products/${product.folder}/01-main.png`}
                  alt={product.name}
                  loading="lazy"
                />
                <span className="product-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="product-info">
                <span className="product-category">GIFTING</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong>Enquire for price</strong>
                <a
                  className="product-enquiry-link"
                  href={`https://wa.me/919398287399?text=${encodeURIComponent(
                    `Hi VAH! I'm interested in ${product.name}. Please share the details and customization options.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="category-bottom-cta">
        <span className="eyebrow">HAVE SOMETHING ELSE IN MIND?</span>
        <h2>Let's make your idea personal.</h2>
        <p>
          Tell us what you have in mind. We would love to help you find
          the right gifting solution.
        </p>
        <a
          href={whatsappLink}
          className="button-light"
          target="_blank"
          rel="noopener noreferrer"
        >
          Share Your Idea <span>↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a href={`${BASE_PATH}/`} className="footer-brand">VAH</a>
        <p>Visual Art Hub · Sadasivpet, Telangana</p>
        <p>Because Every Moment Matters.</p>
        <a href={`${BASE_PATH}/`}>Back to Homepage ↑</a>
        <span>© 2026 VAH – Visual Art Hub. All rights reserved.</span>
      </footer>
    </main>
  );
}
