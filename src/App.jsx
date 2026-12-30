import React, { useState } from "react";
import {
  ArrowUpRight,
  Smartphone,
  Laptop,
  Wrench,
  Headphones,
  ShieldCheck,
  Zap,
  MessageCircle,
  Instagram,
  MapPin,
  Phone,
  CheckCircle2,
  ChevronDown,
  MonitorSmartphone,
  Cpu,
  Cable,
  Menu
} from "lucide-react";

const phone = "2348098630784";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent(
  "Hello UIOconnect, I'd like to make an enquiry."
)}`;
const instagram = "https://instagram.com/uioconnect_stores";

const services = [
  {
    icon: Smartphone,
    title: "Phone Sales & Support",
    description:
      "Explore smartphones and get guidance to find the right device for your needs."
  },
  {
    icon: Laptop,
    title: "Laptop Sales & Support",
    description:
      "Find laptops for business, school and everyday use, with helpful technical support."
  },
  {
    icon: Wrench,
    title: "Device Repairs",
    description:
      "Get professional assistance with device faults, damaged components and repairs."
  },
  {
    icon: MonitorSmartphone,
    title: "Software Solutions",
    description:
      "Software installation, troubleshooting, device setup and performance support."
  },
  {
    icon: Headphones,
    title: "Gadgets & Accessories",
    description:
      "Discover useful accessories and gadgets to improve your everyday tech experience."
  },
  {
    icon: Cpu,
    title: "General Tech Support",
    description:
      "Get assistance choosing, setting up and maintaining the technology you rely on."
  }
];

const products = [
  {
    icon: Smartphone,
    title: "Smartphones",
    description: "Mobile devices for everyday life"
  },
  {
    icon: Laptop,
    title: "Laptops",
    description: "Computing for work and productivity"
  },
  {
    icon: Headphones,
    title: "Audio & Wearables",
    description: "Headphones, earbuds and smart devices"
  },
  {
    icon: Cable,
    title: "Accessories",
    description: "Chargers, cables, cases and more"
  }
];

const benefits = [
  {
    title: "Practical Guidance",
    description:
      "Get help understanding your options before making a purchase."
  },
  {
    title: "Multiple Tech Solutions",
    description:
      "Explore devices, accessories, repairs and technical support in one place."
  },
  {
    title: "Easy Communication",
    description:
      "Reach our team directly through WhatsApp and Instagram."
  },
  {
    title: "Convenient Location",
    description:
      "Visit our store in Soluyi, Gbagada, Lagos."
  }
];

const questions = [
  {
    question: "What services does UIOconnect offer?",
    answer:
      "We offer phone and laptop sales, device repairs, software troubleshooting, gadgets, accessories and general technology support."
  },
  {
    question: "How do I request a device repair?",
    answer:
      "Send us a WhatsApp message describing your device and the problem. Our team will guide you through the next steps."
  },
  {
    question: "Can I check product availability before visiting?",
    answer:
      "Absolutely. Send us a message on WhatsApp or Instagram with the product you are looking for."
  },
  {
    question: "Where is UIOconnect located?",
    answer:
      "We are located at 41 Ayodele Okeowo Street, Soluyi, Gbagada, Lagos."
  },
  {
    question: "How can I contact your team?",
    answer:
      "You can reach us through WhatsApp, Instagram or our business phone number."
  }
];

function App() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement">
        <span className="live-dot"></span>
        YOUR LOCAL DESTINATION FOR SMARTER TECH
        <span>·</span>
        GBAGADA, LAGOS
      </div>

      <header className="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo">
            <span className="logo-icon">U</span>
            <span>
              UIO<span className="blue">connect</span>
              <small>TECH SOLUTIONS</small>
            </span>
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>

          <nav className={menuOpen ? "nav-links show" : "nav-links"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="nav-button"
            >
              Talk to us <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span></span> TECHNOLOGY, MADE SIMPLE
              </div>

              <h1>
                Your tech.
                <br />
                <span>Connected.</span>
                <br />
                Sorted.
              </h1>

              <p className="hero-description">
                From the device you've been looking for to the repair
                you've been putting off, get practical tech solutions
                in one place.
              </p>

              <div className="hero-buttons">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="button primary-button"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                  <ArrowUpRight size={17} />
                </a>

                <a href="#services" className="button outline-button">
                  Explore services
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="hero-trust">
                <ShieldCheck size={25} />
                <div>
                  <strong>Here to help with your tech</strong>
                  <small>Visit our store in Gbagada, Lagos</small>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-glow"></div>
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>

              <div className="phone-device">
                <div className="phone-speaker"></div>
                <div className="phone-screen">
                  <div className="screen-logo">
                    UIO<span>connect</span>
                  </div>
                  <div className="screen-icon">
                    <Zap size={42} />
                  </div>
                  <h3>
                    TECH THAT
                    <br />
                    MOVES WITH YOU
                  </h3>
                  <div className="screen-lines">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-top">
                <Wrench size={22} />
                <div>
                  <strong>Device care</strong>
                  <small>Support & repairs</small>
                </div>
              </div>

              <div className="floating-card floating-bottom">
                <ShieldCheck size={22} />
                <div>
                  <strong>Tech made easier</strong>
                  <small>One place. More solutions.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="container hero-footer">
            <span>SMARTER TECH STARTS HERE</span>
            <span className="footer-line"></span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <div className="container about-grid">
            <div>
              <div className="eyebrow dark-eyebrow">
                <span></span> GET TO KNOW US
              </div>
              <h2>
                Technology should
                <br />
                work <em>for you.</em>
              </h2>
            </div>

            <div className="about-text">
              <h3>
                UIOconnect Tech Solutions helps people and businesses
                get more from the technology they use every day.
              </h3>

              <p>
                Whether you're looking for a new device, need help
                fixing a problem or want the right accessories, we
                make it easier to find the support and solutions you need.
              </p>

              <a href={whatsapp} className="text-link">
                Let's talk about what you need
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span></span> WHAT WE DO
                </div>
                <h2>
                  Solutions for your
                  <br />
                  <em>everyday tech.</em>
                </h2>
              </div>

              <p>
                From finding the right device to getting your current
                one back on track, we're here to help.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-top">
                      <span className="service-icon">
                        <Icon size={23} />
                      </span>
                      <span className="service-number">
                        0{index + 1}
                      </span>
                    </div>

                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Enquire about ${service.title}`}
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="products section" id="products">
          <div className="container">
            <div className="products-heading">
              <div>
                <div className="eyebrow dark-eyebrow">
                  <span></span> FIND YOUR NEXT FAVOURITE
                </div>
                <h2>
                  Good tech.
                  <br />
                  <em>Good choices.</em>
                </h2>
              </div>

              <div className="products-intro">
                <p>
                  Looking for a device or accessory? Tell us what
                  you have in mind and we'll help you check availability.
                </p>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="button dark-button"
                >
                  Ask about products <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <div className="product-grid">
              {products.map((product, index) => {
                const Icon = product.icon;

                return (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="product-card"
                    key={product.title}
                  >
                    <div className={`product-image product-${index + 1}`}>
                      <Icon size={65} strokeWidth={1.2} />
                      <span>0{index + 1}</span>
                    </div>

                    <div className="product-info">
                      <div>
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                      </div>
                      <ArrowUpRight size={20} />
                    </div>
                  </a>
                );
              })}
            </div>

            <p className="availability">
              Product range and availability may vary. Contact us
              to confirm current stock.
            </p>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="why section">
          <div className="container why-grid">
            <div>
              <div className="eyebrow">
                <span></span> THE UIOCONNECT DIFFERENCE
              </div>

              <h2>
                More than
                <br />
                just <em>gadgets.</em>
              </h2>

              <p className="why-description">
                A good tech experience is about more than what you buy.
                It's about getting the right guidance and support along
                the way.
              </p>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="button primary-button"
              >
                Experience the difference
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="benefit-list">
              {benefits.map((benefit, index) => (
                <div className="benefit" key={benefit.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                  <CheckCircle2 size={20} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq section">
          <div className="container faq-grid">
            <div>
              <div className="eyebrow dark-eyebrow">
                <span></span> GOOD TO KNOW
              </div>

              <h2>
                Questions?
                <br />
                <em>We've got you.</em>
              </h2>

              <p>
                Can't find what you're looking for? Send us a message
                and we'll help you out.
              </p>

              <a href={whatsapp} className="text-link">
                Ask us on WhatsApp <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="faq-list">
              {questions.map((item, index) => (
                <div className="faq-item" key={item.question}>
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? -1 : index)
                    }
                  >
                    {item.question}
                    <ChevronDown
                      size={19}
                      className={activeFaq === index ? "rotated" : ""}
                    />
                  </button>

                  {activeFaq === index && (
                    <p>{item.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <div className="container">
            <div className="contact-banner">
              <div className="contact-copy">
                <div className="eyebrow">
                  <span></span> LET'S GET YOU CONNECTED
                </div>

                <h2>
                  What can we
                  <br />
                  <em>help you with?</em>
                </h2>

                <p>
                  Tell us what you need. We're just a message away.
                </p>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="button primary-button"
                >
                  <MessageCircle size={18} />
                  Start a WhatsApp chat
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="contact-art">
                <div className="contact-ring"></div>
                <div className="contact-core">
                  <Zap size={55} />
                </div>
                <span>UIO / CONNECT</span>
              </div>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <Phone size={22} />
                <div>
                  <small>CALL OR WHATSAPP</small>
                  <a href="tel:+2348098630784">
                    +234 809 863 0784
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <Instagram size={22} />
                <div>
                  <small>FOLLOW & MESSAGE</small>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer"
                  >
                    @uioconnect_stores
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <MapPin size={22} />
                <div>
                  <small>COME VISIT</small>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=41+Ayodele+Okeowo+Street+Soluyi+Gbagada+Lagos"
                    target="_blank"
                    rel="noreferrer"
                  >
                    41 Ayodele Okeowo Street,
                    <br />
                    Soluyi, Gbagada, Lagos
                  </a>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe
                title="UIOconnect location"
                src="https://www.google.com/maps?q=41%20Ayodele%20Okeowo%20Street%2C%20Soluyi%2C%20Gbagada%2C%20Lagos&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-top">
          <a href="#home" className="logo">
            <span className="logo-icon">U</span>
            <span>
              UIO<span className="blue">connect</span>
              <small>TECH SOLUTIONS</small>
            </span>
          </a>

          <p>
            Technology, made simpler.
            <br />
            Your tech. Connected. Sorted.
          </p>

          <div className="footer-socials">
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> WhatsApp
            </a>
            <a href={instagram} target="_blank" rel="noreferrer">
              <Instagram size={17} /> Instagram
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} UIOconnect Tech Solutions.
            All rights reserved.
          </span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a
        href={whatsapp}
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </>
  );
}

export default App;
