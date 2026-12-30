
import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Search, Smartphone, Tablet,
  Laptop, Headphones, Cable, Gamepad2, ShieldCheck, BadgeCheck,
  MapPin, Phone, Instagram, MessageCircle, ChevronDown,
  CheckCircle2, ShoppingBag, PackageCheck
} from "lucide-react";

const WHATSAPP = "2348098630784";
const INSTAGRAM = "https://instagram.com/uioconnect_stores";
const ADDRESS = "41 Ayodele Okeowo Street, Soluyi, Gbagada, Lagos";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const categories = [
  "All Products",
  "Phones",
  "iPads & Tablets",
  "MacBooks",
  "Laptops",
  "Audio & Wearables",
  "Accessories",
  "Gaming"
];

const products = [
  { name: "iPhone 16 Pro Max", category: "Phones" },
  { name: "iPhone 16 Pro", category: "Phones" },
  { name: "iPhone 16 Plus", category: "Phones" },
  { name: "iPhone 16", category: "Phones" },
  { name: "iPhone 15 Pro Max", category: "Phones" },
  { name: "iPhone 15 Pro", category: "Phones" },
  { name: "iPhone 15 Plus", category: "Phones" },
  { name: "iPhone 15", category: "Phones" },
  { name: "iPhone 14 Pro Max", category: "Phones" },
  { name: "iPhone 14 Pro", category: "Phones" },
  { name: "Samsung Galaxy S25 Ultra", category: "Phones" },
  { name: "Samsung Galaxy S24 Ultra", category: "Phones" },
  { name: "Samsung Galaxy A Series", category: "Phones" },
  { name: "Samsung Galaxy Z Fold", category: "Phones" },
  { name: "Redmi Note Series", category: "Phones" },

  { name: "iPad Pro 13-inch", category: "iPads & Tablets" },
  { name: "iPad Pro 11-inch", category: "iPads & Tablets" },
  { name: "iPad Air 13-inch", category: "iPads & Tablets" },
  { name: "iPad Air 11-inch", category: "iPads & Tablets" },
  { name: "iPad 10th Generation", category: "iPads & Tablets" },
  { name: "iPad Mini", category: "iPads & Tablets" },
  { name: "Samsung Galaxy Tab S Series", category: "iPads & Tablets" },
  { name: "Samsung Galaxy Tab A Series", category: "iPads & Tablets" },

  { name: "MacBook Pro 16-inch", category: "MacBooks" },
  { name: "MacBook Pro 14-inch", category: "MacBooks" },
  { name: "MacBook Air 15-inch", category: "MacBooks" },
  { name: "MacBook Air 13-inch", category: "MacBooks" },
  { name: "MacBook Pro M3 Series", category: "MacBooks" },
  { name: "MacBook Air M2 Series", category: "MacBooks" },

  { name: "HP EliteBook Series", category: "Laptops" },
  { name: "HP ProBook Series", category: "Laptops" },
  { name: "HP Pavilion Series", category: "Laptops" },
  { name: "Dell XPS Series", category: "Laptops" },
  { name: "Dell Latitude Series", category: "Laptops" },
  { name: "Lenovo ThinkPad Series", category: "Laptops" },
  { name: "Lenovo IdeaPad Series", category: "Laptops" },
  { name: "ASUS VivoBook Series", category: "Laptops" },

  { name: "Apple AirPods Pro", category: "Audio & Wearables" },
  { name: "Apple AirPods", category: "Audio & Wearables" },
  { name: "Apple Watch Series", category: "Audio & Wearables" },
  { name: "Apple Watch Ultra", category: "Audio & Wearables" },
  { name: "Samsung Galaxy Watch", category: "Audio & Wearables" },
  { name: "Sony Wireless Headphones", category: "Audio & Wearables" },
  { name: "JBL Bluetooth Speakers", category: "Audio & Wearables" },

  { name: "USB-C Fast Chargers", category: "Accessories" },
  { name: "Apple MagSafe Chargers", category: "Accessories" },
  { name: "Power Banks", category: "Accessories" },
  { name: "Wireless Mouse", category: "Accessories" },
  { name: "Laptop Bags & Sleeves", category: "Accessories" },
  { name: "USB-C Hubs & Adapters", category: "Accessories" },
  { name: "Phone Cases & Screen Protectors", category: "Accessories" },
  { name: "Laptop Chargers", category: "Accessories" },
  { name: "Bluetooth Keyboards", category: "Accessories" },

  { name: "PlayStation 5", category: "Gaming" },
  { name: "Xbox Series X", category: "Gaming" },
  { name: "Nintendo Switch", category: "Gaming" },
  { name: "PlayStation Controllers", category: "Gaming" }
];

const categoryImages = {
  "Phones": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85",
  "iPads & Tablets": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=85",
  "MacBooks": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85",
  "Laptops": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",
  "Audio & Wearables": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85",
  "Accessories": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=85",
  "Gaming": "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?auto=format&fit=crop&w=1000&q=85"
};

const categoryIcons = {
  "Phones": Smartphone,
  "iPads & Tablets": Tablet,
  "MacBooks": Laptop,
  "Laptops": Laptop,
  "Audio & Wearables": Headphones,
  "Accessories": Cable,
  "Gaming": Gamepad2
};

const services = [
  {
    icon: Smartphone,
    title: "Smartphones",
    text: "Explore Apple, Samsung and other popular smartphone options."
  },
  {
    icon: Laptop,
    title: "Laptops & MacBooks",
    text: "Devices for business, education, creativity and productivity."
  },
  {
    icon: Tablet,
    title: "iPads & Tablets",
    text: "Tablets for work, entertainment, learning and staying connected."
  },
  {
    icon: Headphones,
    title: "Audio & Wearables",
    text: "Headphones, speakers, smartwatches and audio essentials."
  },
  {
    icon: Cable,
    title: "Accessories",
    text: "Chargers, power banks, cables, cases and useful tech add-ons."
  },
  {
    icon: Gamepad2,
    title: "Gaming",
    text: "Gaming consoles and accessories for your entertainment setup."
  }
];

const reasons = [
  {
    icon: BadgeCheck,
    title: "A wide product range",
    text: "Explore phones, computers, tablets, accessories and more in one place."
  },
  {
    icon: ShieldCheck,
    title: "Helpful product guidance",
    text: "Get product information and assistance before making a decision."
  },
  {
    icon: MessageCircle,
    title: "Direct communication",
    text: "Speak with our team directly through WhatsApp or Instagram."
  },
  {
    icon: PackageCheck,
    title: "Simple enquiries",
    text: "Ask about models, specifications, current prices and availability."
  }
];

const faqs = [
  {
    q: "What products do you sell?",
    a: "We offer smartphones, iPads, tablets, MacBooks, laptops, audio devices, accessories and gaming products. Contact us to confirm current availability."
  },
  {
    q: "How do I know the current price?",
    a: "Send us the product name or model on WhatsApp. Our team will confirm the current price and availability."
  },
  {
    q: "Can I order through WhatsApp?",
    a: "Yes. You can enquire about products and discuss your order directly with our team on WhatsApp."
  },
  {
    q: "Where are you located?",
    a: `You can find us at ${ADDRESS}.`
  },
  {
    q: "Do you sell accessories?",
    a: "Yes. Our catalogue includes chargers, power banks, cases, screen protectors, audio products and other accessories."
  }
];

function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className={`section-title ${light ? "section-title-light" : ""}`}>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return products.filter((item) =>
      (activeCategory === "All Products" ||
        item.category === activeCategory) &&
      item.name.toLowerCase().includes(query)
    );
  }, [activeCategory, searchTerm]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="header">
        <div className="container nav">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-symbol">U<span>.</span></span>
            <span className="brand-copy">
              <strong>UIOconnect</strong>
              <small>TECH SOLUTIONS</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {[
              ["Home", "home"],
              ["About", "about"],
              ["Services", "services"],
              ["Marketplace", "marketplace"],
              ["Why us", "why-us"],
              ["Contact", "contact"]
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu}>
                {label}
              </a>
            ))}

            <a
              className="nav-contact"
              href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Let's talk <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />

          <div className="container hero-content">
            <div className="hero-copy">
              <div className="hero-label">
                <span /> YOUR TECHNOLOGY, CONNECTED
              </div>

              <h1>
                Find the tech.
                <br />
                <em>Feel the difference.</em>
              </h1>

              <p>
                From the latest smartphones to powerful laptops and everyday
                essentials, connect with technology that moves with you.
              </p>

              <div className="hero-buttons">
                <a className="btn btn-blue" href="#marketplace">
                  Explore the marketplace <ArrowRight size={17} />
                </a>

                <a
                  className="btn btn-glass"
                  href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Speak to our team <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="hero-proof">
                <span><ShieldCheck size={17} /> Helpful product guidance</span>
                <span><MessageCircle size={17} /> Direct WhatsApp enquiries</span>
              </div>
            </div>

            <div className="hero-side-card">
              <div className="hero-card-top">
                <span>THE TECH EDIT</span>
                <ArrowUpRight size={18} />
              </div>

              <div className="hero-card-image" />

              <div className="hero-card-bottom">
                <div>
                  <small>DISCOVER YOUR NEXT DEVICE</small>
                  <strong>One place. More possibilities.</strong>
                </div>
                <span className="round-arrow"><ArrowUpRight size={19} /></span>
              </div>
            </div>
          </div>

          <div className="hero-strip">
            <div className="container strip-inner">
              <span>SMARTPHONES</span><i />
              <span>COMPUTERS</span><i />
              <span>TABLETS</span><i />
              <span>AUDIO</span><i />
              <span>ACCESSORIES</span><i />
              <span>GAMING</span>
            </div>
          </div>
        </section>

        <section className="intro section" id="about">
          <div className="container intro-grid">
            <div className="intro-visual">
              <div className="intro-photo" />
              <div className="intro-stamp">
                <span>U</span>
                <small>UIOCONNECT<br />TECH SOLUTIONS</small>
              </div>
              <div className="intro-note">
                <CheckCircle2 size={18} /> Your tech destination
              </div>
            </div>

            <div className="intro-copy">
              <SectionTitle
                kicker="GET TO KNOW US"
                title="Good technology should fit the way you live."
                text="UIOconnect Tech Solutions brings a broad range of devices and accessories together, helping customers discover technology for work, learning, creativity and everyday life."
              />

              <p>
                Whether you're looking for a smartphone, a new computer, a
                tablet or the right accessory, our team is available to help
                with product enquiries and information.
              </p>

              <a className="inline-link" href="#marketplace">
                Take a look around <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <SectionTitle
              kicker="WHAT YOU CAN FIND"
              title="Your everyday tech, all in one place."
              text="Explore our key product categories and find the devices and accessories you're looking for."
            />

            <div className="service-grid">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <a href="#marketplace" className="service-card" key={service.title}>
                    <div className="service-card-top">
                      <span>0{index + 1}</span>
                      <span className="service-icon"><Icon size={23} /></span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <span className="service-link">
                      Explore category <ArrowUpRight size={16} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="marketplace section" id="marketplace">
          <div className="container">
            <div className="market-heading">
              <div>
                <span className="kicker">THE UIOCONNECT MARKETPLACE</span>
                <h2>What are you looking for?</h2>
                <p>
                  Browse the catalogue, choose a product and ask us for
                  current pricing and availability.
                </p>
              </div>

              <div className="catalogue-count">
                <ShoppingBag size={20} />
                <div>
                  <strong>{products.length}+</strong>
                  <span>Catalogue options</span>
                </div>
              </div>
            </div>

            <div className="market-controls">
              <label className="search-box">
                <Search size={19} />
                <input
                  type="search"
                  placeholder="Search phones, MacBooks, accessories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <kbd>⌕</kbd>
              </label>

              <span className="result-count">
                {filteredProducts.length} products found
              </span>
            </div>

            <div className="category-tabs">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "category-tab active"
                      : "category-tab"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {filteredProducts.length ? (
              <div className="product-grid">
                {filteredProducts.map((product, index) => {
                  const Icon = categoryIcons[product.category];

                  return (
                    <article className="product-card" key={product.name}>
                      <div className="product-photo">
                        <img
                          src={categoryImages[product.category]}
                          alt={`${product.category} at UIOconnect`}
                          loading={index < 8 ? "eager" : "lazy"}
                        />
                        <span className="product-tag">{product.category}</span>
                        <span className="photo-count">UIO / TECH</span>
                      </div>

                      <div className="product-info">
                        <div className="product-meta">
                          <span><i /> Enquire for availability</span>
                          <Icon size={16} />
                        </div>

                        <h3>{product.name}</h3>

                        <a
                          href={whatsappLink(
                            `Hello UIOconnect, I am interested in ${product.name}. Please share the current price and availability.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="product-link"
                        >
                          Enquire on WhatsApp <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={32} />
                <h3>No matching products</h3>
                <p>Try another search or browse all categories.</p>
                <button
                  className="btn btn-blue"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All Products");
                  }}
                >
                  Show all products
                </button>
              </div>
            )}

            <div className="stock-note">
              <ShieldCheck size={19} />
              <p>
                Product images are representative category photographs.
                Please contact us to confirm the exact model, specifications,
                stock and current price.
              </p>
            </div>
          </div>
        </section>

        <section className="why section" id="why-us">
          <div className="container">
            <SectionTitle
              light
              kicker="THE UIOCONNECT DIFFERENCE"
              title="A smoother way to shop for technology."
              text="We keep the process straightforward, from exploring the catalogue to getting the information you need."
            />

            <div className="why-grid">
              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <article className="why-card" key={reason.title}>
                    <span className="why-icon"><Icon size={24} /></span>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </article>
                );
              })}
            </div>

            <div className="why-banner">
              <div>
                <span>HAVE SOMETHING IN MIND?</span>
                <h3>Let's find the right device for you.</h3>
              </div>

              <a
                className="btn btn-blue"
                href={whatsappLink("Hello UIOconnect, please help me find a product.")}
                target="_blank"
                rel="noreferrer"
              >
                Talk to our team <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="container faq-grid">
            <div className="faq-intro">
              <span className="kicker">GOOD TO KNOW</span>
              <h2>Questions?<br />We've got answers.</h2>
              <p>
                Here are a few things customers commonly ask. If you need
                anything else, just reach out.
              </p>

              <a
                className="inline-link"
                href={whatsappLink("Hello UIOconnect, I have a question.")}
                target="_blank"
                rel="noreferrer"
              >
                Ask us directly <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  className={`faq-item ${openFaq === index ? "faq-active" : ""}`}
                  key={faq.q}
                >
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    aria-expanded={openFaq === index}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={19} />
                  </button>

                  {openFaq === index && (
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-main">
                <span className="kicker">LET'S CONNECT</span>
                <h2>Your next tech purchase starts with a conversation.</h2>
                <p>
                  Tell us what you're looking for. We'll help you with product
                  information, pricing and availability.
                </p>

                <div className="contact-buttons">
                  <a
                    className="btn btn-blue"
                    href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} /> Chat on WhatsApp
                  </a>

                  <a
                    className="btn btn-outline-dark"
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Instagram size={18} /> Follow on Instagram
                  </a>
                </div>
              </div>

              <div className="contact-info">
                <div className="contact-row">
                  <span><MapPin size={20} /></span>
                  <div>
                    <small>FIND OUR STORE</small>
                    <p>{ADDRESS}</p>
                  </div>
                </div>

                <div className="contact-row">
                  <span><Phone size={20} /></span>
                  <div>
                    <small>CALL / WHATSAPP</small>
                    <a href="tel:+2348098630784">+234 809 863 0784</a>
                  </div>
                </div>

                <div className="contact-row">
                  <span><Instagram size={20} /></span>
                  <div>
                    <small>FOLLOW OUR UPDATES</small>
                    <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                      @uioconnect_stores
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-frame">
              <iframe
                title="UIOconnect Tech Solutions location map"
                src="https://www.google.com/maps?q=41%20Ayodele%20Okeowo%20Street%2C%20Soluyi%2C%20Gbagada%2C%20Lagos&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="brand footer-brand">
            <span className="brand-symbol">U<span>.</span></span>
            <span className="brand-copy">
              <strong>UIOconnect</strong>
              <small>TECH SOLUTIONS</small>
            </span>
          </a>

          <p>Technology for the way you live.</p>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#marketplace">Marketplace</a>
            <a href="#contact">Contact</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
          </div>

          <small className="copyright">
            © {new Date().getFullYear()} UIOconnect Tech Solutions. All rights reserved.
          </small>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with UIOconnect on WhatsApp"
      >
        <MessageCircle size={23} />
      </a>
    </>
  );
}
