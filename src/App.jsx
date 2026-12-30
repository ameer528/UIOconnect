
import React, { useMemo, useState } from "react";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Search,
  Smartphone,
  Tablet,
  Laptop,
  Headphones,
  Watch,
  Cable,
  Gamepad2,
  ShieldCheck,
  BadgeCheck,
  Truck,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  ChevronDown,
  CheckCircle2,
  Monitor,
  ShoppingBag,
  Wrench,
  Zap,
  Star,
  PackageCheck,
} from "lucide-react";

const WHATSAPP = "2348098630784";
const INSTAGRAM = "https://instagram.com/uioconnect_stores";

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
  "Gaming",
];

const products = [
  // PHONES
  { name: "iPhone 16 Pro Max", category: "Phones", icon: Smartphone },
  { name: "iPhone 16 Pro", category: "Phones", icon: Smartphone },
  { name: "iPhone 16 Plus", category: "Phones", icon: Smartphone },
  { name: "iPhone 16", category: "Phones", icon: Smartphone },
  { name: "iPhone 15 Pro Max", category: "Phones", icon: Smartphone },
  { name: "iPhone 15 Pro", category: "Phones", icon: Smartphone },
  { name: "iPhone 15 Plus", category: "Phones", icon: Smartphone },
  { name: "iPhone 15", category: "Phones", icon: Smartphone },
  { name: "iPhone 14 Pro Max", category: "Phones", icon: Smartphone },
  { name: "iPhone 14 Pro", category: "Phones", icon: Smartphone },
  { name: "Samsung Galaxy S25 Ultra", category: "Phones", icon: Smartphone },
  { name: "Samsung Galaxy S24 Ultra", category: "Phones", icon: Smartphone },
  { name: "Samsung Galaxy A Series", category: "Phones", icon: Smartphone },
  { name: "Samsung Galaxy Z Fold", category: "Phones", icon: Smartphone },
  { name: "Redmi Note Series", category: "Phones", icon: Smartphone },

  // IPADS AND TABLETS
  { name: "iPad Pro 13-inch", category: "iPads & Tablets", icon: Tablet },
  { name: "iPad Pro 11-inch", category: "iPads & Tablets", icon: Tablet },
  { name: "iPad Air 13-inch", category: "iPads & Tablets", icon: Tablet },
  { name: "iPad Air 11-inch", category: "iPads & Tablets", icon: Tablet },
  { name: "iPad 10th Generation", category: "iPads & Tablets", icon: Tablet },
  { name: "iPad Mini", category: "iPads & Tablets", icon: Tablet },
  { name: "Samsung Galaxy Tab S Series", category: "iPads & Tablets", icon: Tablet },
  { name: "Samsung Galaxy Tab A Series", category: "iPads & Tablets", icon: Tablet },

  // MACBOOKS
  { name: "MacBook Pro 16-inch", category: "MacBooks", icon: Laptop },
  { name: "MacBook Pro 14-inch", category: "MacBooks", icon: Laptop },
  { name: "MacBook Air 15-inch", category: "MacBooks", icon: Laptop },
  { name: "MacBook Air 13-inch", category: "MacBooks", icon: Laptop },
  { name: "MacBook Pro M3 Series", category: "MacBooks", icon: Laptop },
  { name: "MacBook Air M2 Series", category: "MacBooks", icon: Laptop },

  // LAPTOPS
  { name: "HP EliteBook Series", category: "Laptops", icon: Laptop },
  { name: "HP ProBook Series", category: "Laptops", icon: Laptop },
  { name: "HP Pavilion Series", category: "Laptops", icon: Laptop },
  { name: "Dell XPS Series", category: "Laptops", icon: Laptop },
  { name: "Dell Latitude Series", category: "Laptops", icon: Laptop },
  { name: "Lenovo ThinkPad Series", category: "Laptops", icon: Laptop },
  { name: "Lenovo IdeaPad Series", category: "Laptops", icon: Laptop },
  { name: "ASUS VivoBook Series", category: "Laptops", icon: Laptop },

  // AUDIO AND WEARABLES
  { name: "Apple AirPods Pro", category: "Audio & Wearables", icon: Headphones },
  { name: "Apple AirPods", category: "Audio & Wearables", icon: Headphones },
  { name: "Apple Watch Series", category: "Audio & Wearables", icon: Watch },
  { name: "Apple Watch Ultra", category: "Audio & Wearables", icon: Watch },
  { name: "Samsung Galaxy Watch", category: "Audio & Wearables", icon: Watch },
  { name: "Sony Wireless Headphones", category: "Audio & Wearables", icon: Headphones },
  { name: "JBL Bluetooth Speakers", category: "Audio & Wearables", icon: Headphones },

  // ACCESSORIES
  { name: "USB-C Fast Chargers", category: "Accessories", icon: Cable },
  { name: "Apple MagSafe Chargers", category: "Accessories", icon: Cable },
  { name: "Power Banks", category: "Accessories", icon: Cable },
  { name: "Wireless Mouse", category: "Accessories", icon: Cable },
  { name: "Laptop Bags & Sleeves", category: "Accessories", icon: Laptop },
  { name: "USB-C Hubs & Adapters", category: "Accessories", icon: Cable },
  { name: "Phone Cases & Screen Protectors", category: "Accessories", icon: Smartphone },
  { name: "Laptop Chargers", category: "Accessories", icon: Cable },
  { name: "Bluetooth Keyboards", category: "Accessories", icon: Cable },

  // GAMING
  { name: "PlayStation 5", category: "Gaming", icon: Gamepad2 },
  { name: "Xbox Series X", category: "Gaming", icon: Gamepad2 },
  { name: "Nintendo Switch", category: "Gaming", icon: Gamepad2 },
  { name: "PlayStation Controllers", category: "Gaming", icon: Gamepad2 },
];

const services = [
  {
    icon: Smartphone,
    title: "Smartphones",
    description:
      "Explore smartphones from leading brands, including Apple, Samsung and other popular manufacturers.",
  },
  {
    icon: Laptop,
    title: "Laptops & MacBooks",
    description:
      "Find laptops and MacBooks for business, education, creativity and everyday productivity.",
  },
  {
    icon: Tablet,
    title: "iPads & Tablets",
    description:
      "Discover tablets for work, entertainment, learning and staying connected.",
  },
  {
    icon: Headphones,
    title: "Accessories",
    description:
      "Get essential accessories, chargers, audio devices, cables and everyday tech additions.",
  },
  {
    icon: Wrench,
    title: "Tech Support",
    description:
      "Contact our team for enquiries and assistance relating to your technology needs.",
  },
  {
    icon: Gamepad2,
    title: "Gaming Devices",
    description:
      "Explore gaming consoles and accessories for your entertainment setup.",
  },
];

const reasons = [
  {
    icon: BadgeCheck,
    title: "Quality-focused selection",
    description:
      "We help customers explore technology products suited to their needs.",
  },
  {
    icon: ShieldCheck,
    title: "Customer-first service",
    description:
      "Get assistance and product information before making your decision.",
  },
  {
    icon: MessageCircle,
    title: "Easy enquiries",
    description:
      "Reach us directly through WhatsApp or Instagram for quick enquiries.",
  },
  {
    icon: PackageCheck,
    title: "Wide product range",
    description:
      "Explore phones, computers, tablets, accessories and more in one place.",
  },
];

const faqs = [
  {
    question: "What products do you sell?",
    answer:
      "We offer a range of technology products, including smartphones, iPads, tablets, MacBooks, laptops, audio devices, accessories and gaming products. Contact us to confirm availability.",
  },
  {
    question: "How can I check the price of a product?",
    answer:
      "Send us a WhatsApp enquiry with the product name. Our team can provide current pricing and availability.",
  },
  {
    question: "Can I order through WhatsApp?",
    answer:
      "Yes. You can enquire about products and discuss your order directly with our team on WhatsApp.",
  },
  {
    question: "Where is UIOconnect located?",
    answer:
      "We are located at 41 Ayodele Okeowo Street, Soluyi, Gbagada, Lagos.",
  },
  {
    question: "Do you sell accessories?",
    answer:
      "Yes. Our product range includes chargers, power banks, cases, screen protectors, audio products and other accessories.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "heading-light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const matchesSearch = product.name.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">U</span>
            <span>
              <strong>UIOconnect</strong>
              <small>TECH SOLUTIONS</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#marketplace" onClick={closeMenu}>Marketplace</a>
            <a href="#why-us" onClick={closeMenu}>Why Us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a
              className="nav-cta"
              href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
              target="_blank"
              rel="noreferrer"
            >
              Contact Us <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="hero-tag">
                <span className="live-dot" />
                YOUR TECHNOLOGY, CONNECTED
              </span>

              <h1>
                Technology for
                <span> the way you live.</span>
              </h1>

              <p>
                Discover smartphones, laptops, MacBooks, tablets and
                everyday tech essentials at UIOconnect Tech Solutions.
              </p>

              <div className="hero-actions">
                <a href="#marketplace" className="button button-primary">
                  Explore Marketplace <ArrowRight size={18} />
                </a>
                <a href="#about" className="button button-outline">
                  Discover UIOconnect
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-item">
                  <ShieldCheck size={19} />
                  <span>Customer-focused service</span>
                </div>
                <div className="trust-item">
                  <MessageCircle size={19} />
                  <span>Direct enquiries</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />

              <div className="hero-device device-phone">
                <Smartphone size={75} strokeWidth={1.15} />
                <span>SMARTPHONES</span>
              </div>

              <div className="hero-device device-laptop">
                <Laptop size={100} strokeWidth={1.1} />
                <span>COMPUTERS</span>
              </div>

              <div className="hero-device device-tablet">
                <Tablet size={65} strokeWidth={1.15} />
                <span>TABLETS</span>
              </div>

              <div className="hero-floating floating-one">
                <Zap size={17} />
                <span>Explore tech</span>
              </div>

              <div className="hero-floating floating-two">
                <ShoppingBag size={17} />
                <span>50+ product options</span>
              </div>

              <div className="hero-center-label">
                <span>UIO</span>
                <small>CONNECT</small>
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>SMARTPHONES</span>
            <span>COMPUTERS</span>
            <span>TABLETS</span>
            <span>ACCESSORIES</span>
            <span>GAMING</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div className="about-visual">
              <div className="about-panel">
                <div className="about-panel-top">
                  <span className="about-logo">U</span>
                  <span>UIOCONNECT TECH SOLUTIONS</span>
                </div>

                <div className="about-main-icon">
                  <Monitor size={90} strokeWidth={1.1} />
                </div>

                <div className="about-panel-bottom">
                  <div>
                    <strong>Technology</strong>
                    <span>Made accessible</span>
                  </div>
                  <ArrowUpRight size={25} />
                </div>
              </div>

              <div className="about-side-note">
                <CheckCircle2 size={18} />
                Your tech destination
              </div>
            </div>

            <div className="about-content">
              <SectionHeading
                eyebrow="ABOUT UIOCONNECT"
                title="More than a tech store. Your connection to better technology."
                description="UIOconnect Tech Solutions is a technology retail business helping customers explore and access devices and accessories for their everyday needs."
              />

              <p className="body-copy">
                From smartphones and tablets to laptops, MacBooks, audio
                devices and accessories, we bring different technology
                categories together in one place.
              </p>

              <p className="body-copy">
                Our goal is to make discovering the right technology
                straightforward, with a team available to assist with
                enquiries and product information.
              </p>

              <a href="#marketplace" className="text-link">
                Explore our products <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services-section" id="services">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT WE OFFER"
              title="Technology for every need."
              description="Explore the product categories and technology solutions available through UIOconnect."
            />

            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="service-icon">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#marketplace" aria-label={`Explore ${service.title}`}>
                      Explore category <ArrowUpRight size={16} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* MARKETPLACE */}
        <section className="section marketplace-section" id="marketplace">
          <div className="container">
            <div className="marketplace-top">
              <div>
                <span className="eyebrow">THE UIOCONNECT MARKETPLACE</span>
                <h2>Find your next device.</h2>
                <p>
                  Browse our product catalogue and contact us directly
                  to enquire about pricing and availability.
                </p>
              </div>

              <div className="product-count">
                <ShoppingBag size={20} />
                <div>
                  <strong>{products.length}+</strong>
                  <span>Product options</span>
                </div>
              </div>
            </div>

            <div className="market-tools">
              <div className="market-search">
                <Search size={19} />
                <input
                  type="search"
                  placeholder="Search phones, laptops, iPads..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  aria-label="Search products"
                />
                {searchTerm && (
                  <button
                    className="clear-search"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              <div className="market-results">
                Showing <strong>{filteredProducts.length}</strong> products
              </div>
            </div>

            <div className="category-list">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "category-button active"
                      : "category-button"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="market-grid">
                {filteredProducts.map((product) => {
                  const Icon = product.icon;

                  return (
                    <article className="market-card" key={product.name}>
                      <div className="market-product-image">
                        <span className="product-category">
                          {product.category}
                        </span>
                        <div className="product-icon">
                          <Icon size={65} strokeWidth={1.15} />
                        </div>
                        <span className="product-image-caption">
                          UIOCONNECT TECH
                        </span>
                      </div>

                      <div className="market-product-details">
                        <span className="product-availability">
                          <span className="availability-dot" />
                          Enquire for availability
                        </span>

                        <h3>{product.name}</h3>

                        <a
                          className="product-enquire"
                          href={whatsappLink(
                            `Hello UIOconnect, I am interested in ${product.name}. Please share the current price and availability.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Enquire on WhatsApp <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="market-empty">
                <Search size={35} />
                <h3>No products found</h3>
                <p>Try another search or select a different category.</p>
                <button
                  className="button button-primary"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All Products");
                  }}
                >
                  Show all products
                </button>
              </div>
            )}

            <div className="marketplace-note">
              <ShieldCheck size={19} />
              <p>
                Product models are displayed as catalogue options. Please
                contact us to confirm current stock, specifications and prices.
              </p>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="section why-section" id="why-us">
          <div className="container">
            <SectionHeading
              eyebrow="THE UIOCONNECT DIFFERENCE"
              title="A better way to explore technology."
              description="We want your experience of finding technology to be clear, convenient and customer-focused."
              light
            />

            <div className="why-grid">
              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <article className="why-card" key={reason.title}>
                    <div className="why-icon">
                      <Icon size={27} />
                    </div>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="why-cta">
              <div>
                <span>LOOKING FOR SOMETHING?</span>
                <h3>Let's help you find the right tech.</h3>
              </div>
              <a
                href={whatsappLink("Hello UIOconnect, I need help finding a product.")}
                className="button button-primary"
                target="_blank"
                rel="noreferrer"
              >
                Talk to our team <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">NEED TO KNOW</span>
              <h2>Frequently asked questions.</h2>
              <p>
                Find quick answers to common questions about our products
                and how to reach us.
              </p>
              <a
                href={whatsappLink("Hello UIOconnect, I have a question.")}
                className="text-link"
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
                  key={faq.question}
                >
                  <button
                    className="faq-question"
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    aria-expanded={openFaq === index}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={20} />
                  </button>

                  {openFaq === index && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-copy">
                <span className="eyebrow">LET'S CONNECT</span>
                <h2>Your next tech purchase starts here.</h2>
                <p>
                  Have a product in mind or need help with an enquiry?
                  Reach out to UIOconnect Tech Solutions.
                </p>

                <div className="contact-actions">
                  <a
                    href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
                    className="button button-primary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} /> Chat on WhatsApp
                  </a>

                  <a
                    href={INSTAGRAM}
                    className="button button-dark-outline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Instagram size={18} /> Instagram
                  </a>
                </div>
              </div>

              <div className="contact-details">
                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <span>VISIT OUR LOCATION</span>
                    <p>41 Ayodele Okeowo Street, Soluyi, Gbagada, Lagos.</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <Phone size={21} />
                  </div>
                  <div>
                    <span>CALL / WHATSAPP</span>
                    <a href="tel:+2348098630784">+234 809 863 0784</a>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <Instagram size={21} />
                  </div>
                  <div>
                    <span>FOLLOW US</span>
                    <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                      @uioconnect_stores
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-wrap">
              <iframe
                title="UIOconnect Tech Solutions location"
                src="https://www.google.com/maps?q=41%20Ayodele%20Okeowo%20Street%2C%20Soluyi%2C%20Gbagada%2C%20Lagos&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <a href="#home" className="brand footer-brand">
              <span className="brand-mark">U</span>
              <span>
                <strong>UIOconnect</strong>
                <small>TECH SOLUTIONS</small>
              </span>
            </a>

            <p>
              Connecting you to the technology you need, one device at a time.
            </p>

            <div className="footer-socials">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={19} />
              </a>
              <a
                href={whatsappLink("Hello UIOconnect.")}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle size={19} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} UIOconnect Tech Solutions. All rights reserved.</span>
            <div>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="floating-whatsapp"
        href={whatsappLink("Hello UIOconnect, I would like to make an enquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with UIOconnect on WhatsApp"
      >
        <MessageCircle size={25} />
        <span>Chat with us</span>
      </a>
    </>
  );
}

export default App;
