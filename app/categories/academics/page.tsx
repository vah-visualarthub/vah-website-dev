
const BASE_PATH = "/vah-website-dev";

const products = [
  {
    name: "Student Caricature Standees",
    folder: "student-caricature-standees",
    description:
      "Celebrate student achievements and special milestones with personalized caricature standees.",
  },
  {
    name: "Personalized Mementos",
    folder: "personalized-mementos",
    description:
      "Make achievements, celebrations and memorable occasions special with personalized mementos.",
  },
];

export default function AcademicsPage() {
  const whatsappMessage =
    "Hi VAH! I'm looking for personalized products for a school or institution. Please share your options.";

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

        <a
          href={whatsappLink}
          className="header-cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire Now <span>↗</span>
        </a>
      </header>

      <section className="category-hero">
        <div className="category-hero-content">
          <span className="eyebrow">VAH COLLECTION · 02</span>
          <h1>Academics &amp; Institutions</h1>
          <p>
            Meaningful student gifts, achievement mementos and
            personalized creations for schools and institutions.
            Make every milestone worth remembering.
          </p>
          <a href="#category-products" className="button-primary">
            Explore Collection <span>↓</span>
          </a>
        </div>

        <div className="category-hero-image">
          <img
            src={`${BASE_PATH}/images/02-categories/academics-institutions/category-image.png`}
            alt="VAH academics and institutions collection"
          />
        </div>
      </section>

      <section className="category-products-section" id="category-products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CELEBRATING EVERY ACHIEVEMENT</span>
            <h2>Made for memorable milestones.</h2>
          </div>
          <p>
            From individual student keepsakes to institutional
            requirements, share your idea with VAH.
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
                <span className="product-category">ACADEMICS</span>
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
        <span className="eyebrow">SCHOOLS · INSTITUTIONS · EVENTS</span>
        <h2>Have an institutional requirement?</h2>
        <p>
          Tell us about your requirement, quantity and ideas.
          Let's work together to create something meaningful.
        </p>
        <a
          href={whatsappLink}
          className="button-light"
          target="_blank"
          rel="noopener noreferrer"
        >
          Share Your Requirement <span>↗</span>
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
