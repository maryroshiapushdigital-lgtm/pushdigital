import "./Strategy.css";
import Logo from "./assets/logo.png";

const cards = [
  {
    number: "01",
    icon: "🍃",
    title: "Seed",
    description:
      "We begin by planting the core concepts. Deep research, audience mapping, and strategic discovery to define your unique digital DNA.",
  },
  {
    number: "02",
    icon: "🌱",
    title: "Sprout",
    description:
      "Turning strategy into design. We prototype, iterate, and build the visual framework that brings your identity to life in the browser.",
  },
  {
    number: "03",
    icon: "🌲",
    title: "Tree",
    description:
      "Scaling and expansion. We launch your project with full-scale marketing, SEO, and continuous optimization for sustainable growth.",
  },
];

export default function Strategy() {
  return (
    <section id="strategy" className="strategy-section">
      <div className="strategy-container">

        {/* Header */}
        <span className="strategy-label">Our Methodology</span>
        <h2 className="strategy-heading">Strategy &amp; Process</h2>
        <p className="strategy-subtext">
          How We Grow Your Brand: A curated journey from initial concept to
          market dominance.
        </p>

        {/* Grid */}
        <div className="strategy-grid">
          {cards.map(({ number, icon: Icon, title, description }) => (
            <div key={number} className="strategy-card">

              {/* Background Number */}
              <span className="strategy-card-number">{number}</span>

              {/* Content */}
              <div className="strategy-card-content">

                {/* Icon */}
                <span className="strategy-card-icon">{Icon}</span>

                {/* Title */}
                <h3 className="strategy-card-title">{title}</h3>

                {/* Description */}
                <p className="strategy-card-description">{description}</p>

              </div>
            </div>
          ))}
        </div>

      </div>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="nav-logo">
            <div className="logo-placeholder">
              <img
                src={Logo}
                alt="Push Digital Logo"
                className="hero-logo"
              />
              <span className="logo-tagline">We Brand IT!</span>
            </div>
          </div>

          <ul className="nav-links">

  <li>
    <a href="#home" onClick={(e) => {
      e.preventDefault();
      document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    }}>Home</a>
  </li>

  <li>
    <a href="#strategy" onClick={(e) => {
      e.preventDefault();
      document.getElementById("strategy").scrollIntoView({ behavior: "smooth" });
    }}>Strategy</a>
  </li>

  <li>
    <a href="#services" onClick={(e) => {
      e.preventDefault();
      document.getElementById("services").scrollIntoView({ behavior: "smooth" });
    }}>Services</a>
  </li>

  <li>
    <a href="#testimonial" onClick={(e) => {
      e.preventDefault();
      document.getElementById("testimonial").scrollIntoView({ behavior: "smooth" });
    }}>Testimonial</a>
  </li>

  <li>
    <a href="#contact" onClick={(e) => {
      e.preventDefault();
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    }}>Contact</a>
    
  </li>

</ul>

          <button className="nav-cta">Get Started</button>
        </div>
      </nav>
    </section>
  );
}

