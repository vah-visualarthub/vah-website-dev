
const categories = [
  {
    number: "01",
    title: "Gifting & Personalization",
    description:
      "Thoughtful personalized gifts for celebrations, special people and everyday moments.",
    link: "#products",
  },
  {
    number: "02",
    title: "Academics & Institutions",
    description:
      "Meaningful student gifts, school essentials, trophies and institutional requirements.",
    link: "#products",
  },
  {
    number: "03",
    title: "Business & Branding",
    description:
      "Personalized branding products and creative solutions for businesses and teams.",
    link: "#products",
  },
];

const products = [
  { name: "Personalized Mugs", price: "₹249", category: "Gifting" },
  { name: "Acrylic Fridge Magnets", price: "₹99", category: "Gifting" },
  { name: "MDF Keychains", price: "₹99", category: "Gifting" },
  { name: "Photo Cushions", price: "₹299", category: "Gifting" },
  { name: "Student Caricature Standees", price: "₹149", category: "Academics" },
  { name: "School Trophies", price: "₹119", category: "Academics" },
  { name: "Branded Mugs", price: "₹149", category: "Business" },
  { name: "Corporate Mementos", price: "₹119", category: "Business" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#" className="brand">
          <span className="brand-name">VAH</span>
          <span className="brand-caption">VISUAL ART HUB</span>
        </a>

        <nav className="main-nav">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#about">About Us</a>
        </nav>

        <a href="#contact" className="header-cta">
          Share Your Idea <span>↗</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            PERSONALIZED GIFTING & BRANDING SOLUTIONS
          </span>

          <h1>
            Your Ideas.
            <br />
            <span>Our Personal Touch.</span>
          </h1>

          <p className="hero-description">
            From thoughtful gifts to meaningful keepsakes and
            creative branding, we bring your ideas to life
            with a personal touch.
          </p>

          <div className="hero-actions">
            <a href="#products" className="button-primary">
              Explore Products <span>→</span>
            </a>
            <a href="#contact" className="button-secondary">
              Share Your Idea <span>↗</span>
            </a>
          </div>

          <p className="hero-tagline">
            Because Every Moment Matters.
          </p>
        </div>

        <div className="hero-art">
          <div className="hero-art-inner">
            <span className="art-small">MADE WITH</span>
            <span className="art-large">♡</span>
            <span className="art-title">A PERSONAL TOUCH</span>
            <span className="art-bottom">
              YOUR THOUGHTS. OUR CREATIVITY.
            </span>
          </div>
          <span className="art-decoration decoration-one">✳</span>
          <span className="art-decoration decoration-two">✦</span>
        </div>
      </section>

      <section className="intro-strip">
        <p>
          A little thought can make a moment unforgettable.
          <strong> Let's make it personal.</strong>
        </p>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT WE CREATE</span>
            <h2>Something for every idea.</h2>
          </div>
          <p>
            Explore our creative solutions or tell us what
            you have in mind. We are here to help.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href={category.link}
              className="category-card"
              key={category.number}
            >
              <span className="category-number">{category.number}</span>
              <div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <span className="category-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A FEW VAH FAVOURITES</span>
            <h2>Made to make moments special.</h2>
          </div>
          <p>
            Discover a selection of products that can be
            personalized to make them truly yours.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className={`product-visual visual-${index + 1}`}>
                <span className="visual-label">VAH</span>
                <span className="visual-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>
                <h3>{product.name}</h3>
                <p>
                  Starting at <strong>{product.price}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="idea-section" id="about">
        <div>
          <span className="eyebrow">MORE THAN JUST PRODUCTS</span>
          <h2>Have an idea? Let's create it together.</h2>
          <p>
            Already know what you need, or looking for a little
            inspiration? Tell us about it. We will help you
            find the right solution.
          </p>
          <a href="#contact" className="button-light">
            Share Your Idea <span>→</span>
          </a>
        </div>
        <div className="idea-mark">VAH</div>
      </section>

      <section className="contact-section" id="contact">
        <span className="eyebrow">LET'S CONNECT</span>
        <h2>Every great idea starts with a conversation.</h2>
        <p>
          Tell us what you are looking for. We would love
          to help you make it personal.
        </p>
        <a
          href="https://wa.me/919398287399?text=Hi%20VAH%21%20I%27d%20like%20to%20know%20more%20about%20your%20products%20and%20services.%20Please%20help%20me%20with%20the%20details."
          className="button-primary"
        >
          WhatsApp VAH <span>↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a href="#" className="footer-brand">VAH</a>
        <p>Visual Art Hub · Sadasivpet, Telangana</p>
        <p>Because Every Moment Matters.</p>
        <span>© 2026 VAH – Visual Art Hub. All rights reserved.</span>
      </footer>
    </main>
  );
}
