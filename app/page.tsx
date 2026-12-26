
const BASE_PATH = "/vah-website-dev";

const imagePath = (path: string) => `${BASE_PATH}/images/${path}`;

const categories = [
  {
    number: "01",
    title: "Gifting & Personalization",
    description:
      "Thoughtful personalized gifts for celebrations, special people and everyday moments.",
    image: "02-categories/personalized-gifting/category-image.png",
    link: "#products",
  },
  {
    number: "02",
    title: "Academics & Institutions",
    description:
      "Meaningful student gifts, school essentials, trophies and institutional requirements.",
    image: "02-categories/academics-institutions/category-image.png",
    link: "#products",
  },
  {
    number: "03",
    title: "Business & Branding",
    description:
      "Personalized branding products and creative solutions for businesses and teams.",
    image: "02-categories/business-branding/category-image.png",
    link: "#products",
  },
];

const products = [
  {
    name: "Personalized Mugs",
    category: "Gifting",
    folder: "personalized-mugs",
    startingPrice: 249,
  },
  {
    name: "Acrylic Magnetic Photo Frame",
    category: "Gifting",
    folder: "acrylic-magnetic-photo-frames",
    startingPrice: 99,
  },
  {
    name: "MDF Photo Keychains",
    category: "Gifting",
    folder: "mdf-photo-keychains",
    startingPrice: 99,
  },
  {
    name: "Red Fur Photo Cushion",
    category: "Gifting",
    folder: "red-fur-photo-cushions",
    startingPrice: 299,
  },
  {
    name: "Student Caricature Standees",
    category: "Academics",
    folder: "student-caricature-standees",
    startingPrice: 149,
  },
  {
    name: "Personalized Mementos",
    category: "Academics",
    folder: "personalized-mementos",
    startingPrice: 119,
  },
  {
    name: "Temperature Water Bottle",
    category: "Business",
    folder: "temperature-water-bottles",
    startingPrice: 199,
  },
  {
    name: "3-in-1 Corporate Gift Set",
    category: "Business",
    folder: "corporate-gift-sets",
    startingPrice: 119,
  },
];

export default function Home() {
  return (
    <main>
      {/* HEADER */}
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

      {/* HERO */}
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

        <div className="hero-image">
          <img
            src={imagePath("01-hero/homepage-hero.png")}
            alt="VAH personalized gifts and creative products"
          />
        </div>
      </section>

      {/* INTRO */}
      <section className="intro-strip">
        <p>
          A little thought can make a moment unforgettable.
          <strong> Let's make it personal.</strong>
        </p>
      </section>

      {/* CATEGORIES */}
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
              <span className="category-number">
                {category.number}
              </span>

              <div className="category-image">
                <img
                  src={imagePath(category.image)}
                  alt={category.title}
                />
              </div>

              <div className="category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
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
            <article className="product-card" key={product.folder}>
              <div className="product-visual">
                <img
                  src={imagePath(
                    `03-products/${product.folder}/01-main.png`
                  )}
                  alt={product.name}
                  loading="lazy"
                />
                <span className="product-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>
                <h3>{product.name}</h3>
                <p>
                  <strong>
                    Starting at ₹{product.startingPrice}
                  </strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SHARE YOUR IDEA */}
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

      {/* CONTACT */}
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
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp VAH <span>↗</span>
        </a>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#" className="footer-brand">VAH</a>
        <p>Visual Art Hub · Sadasivpet, Telangana</p>
        <p>Because Every Moment Matters.</p>
        <span>© 2026 VAH – Visual Art Hub. All rights reserved.</span>
      </footer>
    </main>
  );
}
